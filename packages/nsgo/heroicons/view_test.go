package heroicons

import (
	"fmt"
	"strings"
	"testing"
	"time"

	"github.com/nsgo-dev/nsgo/core"
	"github.com/nsgo-dev/nsgo/nsgotest"
)

func TestMain(m *testing.M) { nsgotest.Main(m) }

func parses(svg []byte) error {
	_, err := core.ParseSVG(svg)
	return err
}

func drawn(app *nsgotest.App) string {
	var b strings.Builder
	var visit func(*nsgotest.View)
	visit = func(v *nsgotest.View) {
		b.WriteString(fmt.Sprint(v.Ops))
		for _, child := range v.Children {
			visit(child)
		}
	}
	visit(app.Find("id:icon"))
	return b.String()
}

func start(t *testing.T, ic *Icon, o Options, options ...nsgotest.Option) *nsgotest.App {
	o.TestID = "icon"
	page := func(*core.Scope) core.Node {
		return core.View{Style: core.Style{Padding: core.All(20)}, Children: []core.Node{ic.View(o)}}
	}
	return nsgotest.Start(t, page, append(options, nsgotest.Size(64, 64))...)
}

func TestHover(t *testing.T) {
	for _, less := range []bool{false, true} {
		app := start(t, Heart, Options{}, nsgotest.Environment(core.Environment{ReduceMotion: less}))
		rest := drawn(app)
		if !strings.ContainsAny(rest, "0123456789") {
			t.Fatal("the icon draws nothing")
		}
		app.Hover("id:icon")
		app.Advance(150 * time.Millisecond)
		if moved := drawn(app) != rest; moved == less {
			t.Fatalf("moved is %v with less motion %v", moved, less)
		}
		app.Advance(5 * time.Second)
		if drawn(app) != rest {
			t.Fatal("did not come to rest")
		}
	}
}

func TestState(t *testing.T) {
	idle := drawn(start(t, GlobeAlt, Options{}))
	app := start(t, GlobeAlt, Options{State: func() State { return Working }})
	app.Advance(300 * time.Millisecond)
	first := drawn(app)
	app.Advance(300 * time.Millisecond)
	if first == idle || drawn(app) == first {
		t.Fatal("a working icon keeps moving")
	}
	app = start(t, GlobeAlt, Options{State: func() State { return Done }})
	app.Advance(5 * time.Second)
	if drawn(app) == idle {
		t.Fatal("a done icon has a drawing of its own")
	}
}

func TestThemeColor(t *testing.T) {
	var set func(*core.Theme)
	inside := func(color core.Color) *nsgotest.App {
		return nsgotest.Start(t, func(*core.Scope) core.Node {
			return core.View{
				Style: core.Style{Padding: core.All(20), Color: core.RGB(0xe11d48)},
				Children: []core.Node{core.Func(func(cx *core.Scope) core.Node {
					set = cx.SetTheme
					return Heart.View(Options{Color: color, TestID: "icon"})
				})},
			}
		}, nsgotest.Size(64, 64))
	}
	plain := drawn(inside(0))
	if drawn(inside(core.CurrentColor)) != plain {
		t.Fatal("the current color is not that of the text around the icon")
	}
	app := inside(core.ColorAccent)
	before := drawn(app)
	if before == plain {
		t.Fatal("the theme's color changed nothing")
	}
	theme := core.DefaultTheme().Clone()
	theme.Light.Accent, theme.Dark.Accent = core.RGB(0x00ff00), core.RGB(0x00ff00)
	set(theme)
	app.Advance(100 * time.Millisecond)
	if drawn(app) == before {
		t.Fatal("the icon kept the color of the theme before")
	}
	Heart.SVG(Options{Color: core.ColorAccent})
}
