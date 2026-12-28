// Package heroicons is Heroicons Animated for NSGo: Heroicons that move on hover, and that can show what the thing they stand for is doing.
//
//	heroicons.Heart.View(heroicons.Options{Size: 20})
package heroicons

import (
	"fmt"
	"time"

	"github.com/nsgo-dev/nsgo/core"
)

// Options says how View shows an icon. The zero value is a 24-point icon in the colour of the text around it.
type Options struct {
	// Size is the width and height; 24 when 0.
	Size core.Points
	// Color is the icon's colour; that of the text around it when zero.
	Color core.Color
	// StrokeWidth is the width of the lines, of the 24 units the icon is wide; 1.5 when 0.
	StrokeWidth float64
	// State is what the thing the icon stands for is doing; Idle when nil. In a state other than Idle, hovering does nothing.
	State func() State
	// Hovered plays the motion while it reports true, so that a button around the icon can.
	Hovered func() bool
	// Still ignores the mouse.
	Still bool
	// Label names the icon for assistive technology; without one it is a decoration.
	Label string
	// TestID names the icon's view for tests.
	TestID string
}

func (o Options) paint() paint {
	p := paint{"currentColor", o.StrokeWidth}
	if p.strokeWidth <= 0 {
		p.strokeWidth = 1.5
	}
	if o.Color != 0 && !o.Color.IsDeferred() {
		r, g, b, a := o.Color.Components()
		p.color = fmt.Sprintf("#%02X%02X%02X%02X", int(r*255+.5), int(g*255+.5), int(b*255+.5), int(a*255+.5))
	}
	return p
}

func (o Options) state() State {
	if o.State == nil {
		return Idle
	}
	return o.State()
}

// SVG returns the icon at rest, for places that take an SVG, such as a menu. A theme's colour needs a view to resolve in,
// so an icon in one takes the colour of the text around it.
func (ic *Icon) SVG(o Options) *core.SVG {
	return core.MustParseSVG(ic.svg(o.state(), resting, false, o.paint()))
}

// View shows the icon and plays its motion.
func (ic *Icon) View(o Options) core.Node {
	return core.Func(func(cx *core.Scope) core.Node {
		size := o.Size
		if size <= 0 {
			size = 24
		}
		resolved := func() Options {
			at := o
			at.Color = cx.ResolveColor(o.Color)
			return at
		}
		mouse := core.NewSignal(cx, false)
		shown := core.NewSignal(cx, core.Untracked(cx, func() *core.SVG { return ic.SVG(resolved()) }))
		var p player
		var look paint
		var stop func()
		var step func(time.Time)
		step = func(now time.Time) {
			at, moving := p.position(now)
			shown.Set(core.MustParseSVG(ic.svg(p.state, at, p.calm, look)))
			stop = nil
			if moving {
				stop = cx.RequestAnimationFrame(step)
			}
		}
		cx.Effect(func() {
			hovered := !o.Still && mouse.Get() || o.Hovered != nil && o.Hovered()
			now := cx.Now()
			look = resolved().paint()
			p.set(ic, o.state(), hovered, cx.Env().ReduceMotion(), now)
			if stop != nil {
				stop()
			}
			step(now)
		})
		reach := size * margin / 24
		return core.View{
			Style:        core.Style{Width: core.Pt(size), Height: core.Pt(size)},
			TestID:       o.TestID,
			OnMouseEnter: func(core.MouseEvent) { mouse.Set(true) },
			OnMouseLeave: func(core.MouseEvent) { mouse.Set(false) },
			Children: []core.Node{core.SVGView{
				SVGFunc: shown.Get,
				Label:   o.Label,
				Style: core.Style{
					Position: core.Absolute, Left: core.Pt(-reach), Top: core.Pt(-reach),
					Width: core.Pt(size + 2*reach), Height: core.Pt(size + 2*reach),
					PointerEvents: core.PointerEventsNone,
				},
			}},
		}
	})
}
