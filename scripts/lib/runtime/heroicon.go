package heroicons

import (
	"fmt"
	"html"
	"math"
	"strconv"
	"strings"
	"time"
)

// State is what the thing an icon stands for is doing.
type State uint8

const (
	Idle State = iota
	Waiting
	Working
	Failed
	Done
)

type ease uint8

const (
	easeInOut ease = iota
	easeOut
	linear
)

func (e ease) at(t float64) float64 {
	switch {
	case e == linear:
		return t
	case e == easeOut:
		return 1 - (1-t)*(1-t)
	case t < 0.5:
		return 2 * t * t
	default:
		return 1 - 2*(1-t)*(1-t)
	}
}

// motion is keyframes for any of the channels, all on the same times, which are evenly spaced when nil.
// A nil channel stays at its rest value.
type motion struct {
	rotate, x, y, scaleX, scaleY, opacity []float64
	// draw is how much of the stroke is drawn, 0 to 1.
	draw, times     []float64
	duration, delay time.Duration
	loop            bool
	ease            ease
}

// resting is the time of a motion that is over, which shows its last keyframe.
const resting time.Duration = -1

func (m *motion) sample(values []float64, rest float64, at time.Duration) float64 {
	if len(values) == 0 {
		return rest
	}
	last := len(values) - 1
	if at == resting {
		return values[last]
	}
	progress := float64(at-m.delay) / float64(m.duration)
	if progress <= 0 {
		return values[0]
	}
	if m.loop {
		progress -= math.Floor(progress)
	} else if progress >= 1 {
		return values[last]
	}
	time := func(i int) float64 {
		if m.times != nil {
			return m.times[i]
		}
		return float64(i) / float64(last)
	}
	next := 1
	for next < last && progress >= time(next) {
		next++
	}
	from, to := time(next-1), time(next)
	t := min(max((progress-from)/(to-from), 0), 1)
	return values[next-1] + (values[next]-values[next-1])*m.ease.at(t)
}

type part struct {
	d              string
	filled, dashed bool
	// notched parts have the drawing's notch cut out of them.
	notched bool
	// origin is the pivot of the rotation and scale, the centre when nil.
	origin *[2]float64
	// length is that of the longest subpath, for a part that draws in.
	length float64
	motion *motion
}

type drawing struct {
	parts []part
	// motion is the whole icon's, around its centre.
	motion *motion
	// notch is a circle kept clear around a state's mark: its centre and radius.
	notch *[3]float64
}

// Icon is an animated icon, on a grid of 24 units.
type Icon struct {
	name   string
	idle   drawing
	states *[4]drawing
}

// Name is the icon's name, such as "arrow-path".
func (ic *Icon) Name() string { return ic.name }

// HasStates reports whether the icon has drawings for the states other than Idle.
// Without them it looks idle in every state.
func (ic *Icon) HasStates() bool { return ic.states != nil }

func (ic *Icon) shown(state State) State {
	if ic.states == nil || state > Done {
		return Idle
	}
	return state
}

func (ic *Icon) drawing(state State) *drawing {
	if state = ic.shown(state); state != Idle {
		return &ic.states[state-1]
	}
	return &ic.idle
}

// length is how long the motion in a state takes, and whether it repeats instead.
func (ic *Icon) length(state State) (end time.Duration, loops bool) {
	d := ic.drawing(state)
	add := func(m *motion) {
		if m != nil {
			end, loops = max(end, m.delay+m.duration), loops || m.loop
		}
	}
	add(d.motion)
	for i := range d.parts {
		add(d.parts[i].motion)
	}
	return end, loops
}

// margin is how far past the grid a motion may reach, in its units.
const margin = 6

type paint struct {
	color       string
	strokeWidth float64
}

func number(v float64) string {
	// Adding zero turns -0 into 0.
	return strconv.FormatFloat(math.Round(v*1e4)/1e4+0, 'f', -1, 64)
}

// place writes where a motion has moved an element to, and how opaque it is.
func place(b *strings.Builder, m *motion, origin [2]float64, at time.Duration) {
	if m == nil {
		return
	}
	sin, cos := math.Sincos(m.sample(m.rotate, 0, at) * math.Pi / 180)
	sx, sy := m.sample(m.scaleX, 1, at), m.sample(m.scaleY, 1, at)
	x, y := origin[0], origin[1]
	mx := [6]float64{cos * sx, sin * sx, -sin * sy, cos * sy, 0, 0}
	mx[4] = x + m.sample(m.x, 0, at) - mx[0]*x - mx[2]*y
	mx[5] = y + m.sample(m.y, 0, at) - mx[1]*x - mx[3]*y
	b.WriteString(` transform="matrix(`)
	for i, v := range mx {
		if i > 0 {
			b.WriteByte(' ')
		}
		b.WriteString(number(v))
	}
	b.WriteString(`)"`)
	if o := m.sample(m.opacity, 1, at); o < 1 {
		fmt.Fprintf(b, ` opacity="%s"`, number(o))
	}
}

// svg writes the icon at a time in its motion, with room around it for what moves out of the grid. When calm, it is at
// rest but for the fade of a waiting icon.
func (ic *Icon) svg(state State, at time.Duration, calm bool, p paint) []byte {
	d := ic.drawing(state)
	whole, wholeAt := d.motion, at
	if calm && at != resting {
		whole, at = ic.drawing(Waiting).motion, resting
	}
	centre := [2]float64{12, 12}
	color := html.EscapeString(p.color)
	var b strings.Builder
	fmt.Fprintf(&b, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="%d %d %d %d" width="%[3]d" height="%[4]d" fill="none">`,
		-margin, -margin, 24+2*margin, 24+2*margin)
	if n := d.notch; n != nil {
		r := number(n[2])
		fmt.Fprintf(&b, `<defs><clipPath id="notch"><path clip-rule="evenodd" d="M-12 -12H36V36H-12ZM%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%[5]s 0Z"/></clipPath></defs>`,
			number(n[0]-n[2]), number(n[1]), r, r, number(2*n[2]), r, r)
	}
	b.WriteString("<g")
	// An idle icon rests as it is drawn, wherever its motion ends.
	if ic.shown(state) != Idle || wholeAt != resting {
		place(&b, whole, centre, wholeAt)
	}
	b.WriteByte('>')
	for i := range d.parts {
		pt := &d.parts[i]
		drawn := 1.0
		if pt.motion != nil {
			drawn = pt.motion.sample(pt.motion.draw, 1, at)
			if drawn <= 0 || pt.motion.sample(pt.motion.opacity, 1, at) <= 0 {
				continue
			}
		}
		fmt.Fprintf(&b, `<path d="%s"`, pt.d)
		if pt.filled {
			fmt.Fprintf(&b, ` fill="%s"`, color)
		} else {
			fmt.Fprintf(&b, ` stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"`, color, number(p.strokeWidth))
		}
		if pt.dashed {
			b.WriteString(` stroke-dasharray="1.5 3"`)
		} else if drawn < 1 {
			fmt.Fprintf(&b, ` stroke-dasharray="%s %[1]s" stroke-dashoffset="%s"`, number(pt.length), number(pt.length*(1-drawn)))
		}
		if pt.notched {
			b.WriteString(` clip-path="url(#notch)"`)
		}
		origin := centre
		if pt.origin != nil {
			origin = *pt.origin
		}
		place(&b, pt.motion, origin, at)
		b.WriteString("/>")
	}
	b.WriteString("</g></svg>")
	return []byte(b.String())
}

// player keeps the motion of one icon on screen. An idle icon plays once from the moment it is hovered, to the end
// even when the hover is over before. In any other state it plays the motion of that state.
type player struct {
	icon             *Icon
	state            State
	hovered, playing bool
	// calm is set for people who ask for less motion: a waiting or working icon only fades, and any other is at rest.
	calm    bool
	started time.Time
}

func (p *player) set(ic *Icon, state State, hovered, calm bool, now time.Time) {
	state = ic.shown(state)
	if p.icon != ic || p.state != state {
		p.icon, p.state = ic, state
		p.playing, p.started = state != Idle, now
	}
	if _, moving := p.position(now); state == Idle && hovered && !p.hovered && !moving {
		p.playing, p.started = true, now
	}
	p.hovered, p.calm = hovered, calm
}

// position is how far into its motion the icon is, and whether it still moves.
func (p *player) position(now time.Time) (time.Duration, bool) {
	if !p.playing || p.calm && p.state != Waiting && p.state != Working {
		return resting, false
	}
	at := max(now.Sub(p.started), 0)
	if end, loops := p.icon.length(p.state); !loops && at >= end {
		return resting, false
	}
	return at, true
}
