// Package heroicons is Heroicons Animated for MyGo: Heroicons that move on hover, and that can show what the thing they stand for is doing.
//
//	heroicons.Heart.View(c, heroicons.Options{Size: 20})
package heroicons

import (
	"fmt"

	"github.com/egoist/mygo/ui"
)

// Options says how View shows an icon. The zero value is a 24-point icon in the colour of the text around it.
type Options struct {
	// Size is the width and height; 24 when 0.
	Size float32
	// Color is the icon's colour; that of the text around it when zero.
	Color ui.Color
	// StrokeWidth is the width of the lines, of the 24 units the icon is wide; 1.5 when 0.
	StrokeWidth float64
	// State is what the thing the icon stands for is doing. In a state other than Idle, hovering does nothing.
	State State
	// Hovered plays the motion as if the icon were hovered, so that a button around it can.
	Hovered bool
	// Still ignores the pointer.
	Still bool
	// Label names the icon for assistive technology; without one it is a decoration.
	Label string
}

func (o Options) stroke() float64 {
	if o.StrokeWidth <= 0 {
		return 1.5
	}
	return o.StrokeWidth
}

// SVG returns the icon at rest, for places that take an SVG, such as a menu.
func (ic *Icon) SVG(o Options) *ui.SVG {
	color := "currentColor"
	if o.Color != (ui.Color{}) {
		color = fmt.Sprintf("#%02X%02X%02X%02X", o.Color.R, o.Color.G, o.Color.B, o.Color.A)
	}
	return ui.MustParseSVG(ic.svg(o.State, resting, false, paint{color, o.stroke()}))
}

// View shows the icon and plays its motion.
func (ic *Icon) View(c *ui.Context, o Options) ui.Element {
	size := o.Size
	if size <= 0 {
		size = 24
	}
	box := ui.Box(c).Size(size, size).Shrink(0)
	if o.Label != "" {
		box = box.Label(o.Label)
	}
	p := ui.Local(box, "heroicons.player", func() player { return player{} })
	p.set(ic, o.State, o.Hovered || !o.Still && box.Hovered(), c.Preferences().ReduceMotion, c.Now())
	at, moving := p.position(c.Now())
	if moving {
		c.Invalidate()
	}
	reach := size * margin / 24
	box.Children(func() {
		icon := ui.Icon(c, ui.MustParseSVG(ic.svg(o.State, at, p.calm, paint{"currentColor", o.stroke()}))).
			Absolute().Left(-reach).Top(-reach).Size(size+2*reach, size+2*reach)
		if o.Color != (ui.Color{}) {
			icon.TextColor(o.Color)
		}
	})
	return box
}
