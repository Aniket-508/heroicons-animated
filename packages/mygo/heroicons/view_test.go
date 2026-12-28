package heroicons

import (
	"bytes"
	"testing"
	"time"

	"github.com/egoist/mygo/ui"
)

func parses(svg []byte) error {
	_, err := ui.ParseSVG(svg)
	return err
}

func TestView(t *testing.T) {
	for _, less := range []bool{false, true} {
		tt := ui.NewTesterWith(func(c *ui.Context) {
			ui.Box(c).Padding(20).Children(func() { Heart.View(c, Options{}) })
		}, 64, 64, ui.TesterOptions{Preferences: ui.Preferences{ReduceMotion: less}})
		tt.Frame()
		before := bytes.Clone(tt.Image().Pix)
		if bytes.Equal(before, make([]byte, len(before))) || tt.FramePending() {
			t.Fatal("an icon at rest is drawn once")
		}
		tt.Move(32, 32)
		tt.Advance(150 * time.Millisecond)
		if moved := !bytes.Equal(before, tt.Image().Pix); moved == less {
			t.Fatalf("moved is %v with less motion %v", moved, less)
		}
		tt.Advance(5 * time.Second)
		if !bytes.Equal(before, tt.Image().Pix) || tt.FramePending() {
			t.Fatal("did not come to rest")
		}
	}
}

func TestStateAndColor(t *testing.T) {
	state, color := Idle, ui.Color{}
	tt := ui.NewTesterWith(func(c *ui.Context) {
		GlobeAlt.View(c, Options{Size: 64, State: state, Color: color})
	}, 64, 64, ui.TesterOptions{})
	image := func() []byte { tt.Frame(); return bytes.Clone(tt.Image().Pix) }
	idle := image()
	color = ui.RGB(255, 0, 0)
	if bytes.Equal(idle, image()) {
		t.Fatal("the color changed nothing")
	}
	color, state = ui.Color{}, Done
	tt.Frame()
	tt.Advance(5 * time.Second)
	if bytes.Equal(idle, image()) || tt.FramePending() {
		t.Fatal("the state changed nothing, or kept moving")
	}
}
