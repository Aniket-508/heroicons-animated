package heroicons

import (
	"bytes"
	"testing"
	"time"
)

var black = paint{color: "currentColor", strokeWidth: 1.5}

func TestEveryFrameParses(t *testing.T) {
	seen := map[string]bool{}
	withStates := 0
	for _, ic := range All() {
		if seen[ic.Name()] {
			t.Fatal(ic.Name(), "is listed twice")
		}
		seen[ic.Name()] = true
		if ic.HasStates() {
			withStates++
		}
		still, moves := ic.svg(Idle, resting, false, black), false
		for state := Idle; state <= Done; state++ {
			for _, at := range []time.Duration{resting, 0, 90, 210, 333, 5000} {
				if at > 0 {
					at *= time.Millisecond
				}
				svg := ic.svg(state, at, false, black)
				if err := parses(svg); err != nil || bytes.Contains(svg, []byte("NaN")) {
					t.Fatalf("%s: %v\n%s", ic.Name(), err, svg)
				}
				moves = moves || state == Idle && !bytes.Equal(svg, still)
			}
		}
		if !moves {
			t.Error(ic.Name(), "does not move")
		}
	}
	if len(seen) < 300 || withStates != 24 {
		t.Fatal(len(seen), "icons,", withStates, "with states")
	}
}

func TestPlayer(t *testing.T) {
	at := func(ms int) time.Time { return time.Unix(0, 0).Add(time.Duration(ms) * time.Millisecond) }
	moving := func(p *player, ms int) bool { _, moving := p.position(at(ms)); return moving }
	var p player

	p.set(Heart, Working, false, false, at(0))
	if moving(&p, 1) {
		t.Fatal("an icon without states moved for one")
	}
	p.set(Heart, Idle, true, false, at(0))
	p.set(Heart, Idle, false, false, at(10))
	if !moving(&p, 100) || moving(&p, 10_000) {
		t.Fatal("a hover plays once, to the end")
	}
	p.set(GlobeAlt, Working, false, false, at(0))
	if !moving(&p, 1_000_000) {
		t.Fatal("a working icon keeps moving")
	}
	p.set(GlobeAlt, Working, false, true, at(0))
	if !moving(&p, 900) {
		t.Fatal("a working icon fades when asked for less motion")
	}
	p.set(GlobeAlt, Done, true, true, at(0))
	if moving(&p, 1) {
		t.Fatal("moved while asked for less motion")
	}
}

func TestLessMotionLeavesOnlyAFade(t *testing.T) {
	still := GlobeAlt.svg(Working, resting, true, black)
	faded := GlobeAlt.svg(Working, 900*time.Millisecond, true, black)
	_, stillParts, _ := bytes.Cut(still, []byte("<path"))
	_, fadedParts, _ := bytes.Cut(faded, []byte("<path"))
	if !bytes.Contains(faded, []byte(`opacity="0.45"`)) || !bytes.Equal(stillParts, fadedParts) {
		t.Fatalf("%s\n%s", still, faded)
	}
}
