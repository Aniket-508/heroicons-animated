//! Draws a frame of an icon on an NSH canvas.

use heroicons_animated::{Frame, Shape};
use nsh_core::Color;
use nsh_core::canvas::{
    CanvasOp, Drawing, FillRule, LineCap, LineJoin, Num, Paint, Path, PathOp, ViewPaint, svg_path,
};
use nsh_core::prelude::px;

/// How far past the grid a motion may reach, in its units.
pub(crate) const MARGIN: f64 = 6.0;

fn constant(value: f64) -> Num {
    Num::Const(value as f32)
}

/// `outer`, with `inner` inside of it.
fn then([a, b, c, d, e, f]: [f64; 6], [g, h, i, j, k, l]: [f64; 6]) -> [f64; 6] {
    [
        a * g + c * h,
        b * g + d * h,
        a * i + c * j,
        b * i + d * j,
        a * k + c * l + e,
        b * k + d * l + f,
    ]
}

/// Everything but a circle, by the even-odd rule.
fn around([x, y, r]: [f64; 3]) -> Path {
    [
        PathOp::Rect([-100.0, -100.0, 200.0, 200.0].map(constant)),
        PathOp::Ellipse {
            geometry: [x, y, r, r, 0.0].map(constant),
            start: constant(0.0),
            end: constant(std::f64::consts::TAU),
            ccw: false,
        },
        PathOp::Close,
    ]
    .into()
}

/// The frame at `scale` points per unit, in `color` or that of the text. The
/// opacity of the whole icon is left to the view.
pub(crate) fn draw(frame: &Frame, scale: f64, stroke_width: f64, color: Option<Color>) -> Drawing {
    let corner = MARGIN * scale;
    let outer = then([scale, 0.0, 0.0, scale, corner, corner], frame.matrix);
    let mut drawing = Drawing::default();
    for shape in &frame.shapes {
        drawing.ops.push(CanvasOp::Save);
        paint(&mut drawing, shape, outer, stroke_width, color);
        drawing.ops.push(CanvasOp::Restore);
    }
    drawing
}

fn paint(
    drawing: &mut Drawing,
    shape: &Shape,
    outer: [f64; 6],
    stroke_width: f64,
    color: Option<Color>,
) {
    let ops = &mut drawing.ops;
    let matrix = then(outer, shape.matrix);
    ops.push(CanvasOp::SetTransform(matrix.map(constant)));
    ops.push(CanvasOp::GlobalAlpha(constant(shape.opacity)));
    if let Some(notch) = shape.notch {
        ops.push(CanvasOp::Clip(Some(around(notch)), FillRule::EvenOdd));
    }
    if color.is_none() {
        let current = if shape.filled {
            ViewPaint::FillCurrentColor
        } else {
            ViewPaint::StrokeCurrentColor
        };
        drawing.view_paints.push((ops.len() as u32, current));
    }
    let ink = Paint::Color(color.unwrap_or(Color::BLACK));
    let path = svg_path(shape.d);
    if shape.filled {
        ops.push(CanvasOp::FillStyle(ink));
        ops.push(CanvasOp::Fill(Some(path), FillRule::NonZero));
        return;
    }
    ops.push(CanvasOp::StrokeStyle(ink));
    ops.push(CanvasOp::LineWidth(constant(stroke_width)));
    ops.push(CanvasOp::LineCap(LineCap::Round));
    ops.push(CanvasOp::LineJoin(LineJoin::Round));
    if let Some((dashes, offset)) = shape.dashes {
        ops.push(CanvasOp::LineDash(
            dashes.map(|dash| px(dash as f32)).into(),
        ));
        ops.push(CanvasOp::LineDashOffset(constant(offset)));
    }
    ops.push(CanvasOp::Stroke(Some(path)));
}
