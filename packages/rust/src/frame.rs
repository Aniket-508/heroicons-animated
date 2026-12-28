use std::fmt::Write;

#[derive(Debug, Clone, Copy)]
pub(crate) struct Matrix(pub(crate) [f64; 6]);

impl Matrix {
    pub(crate) const IDENTITY: Matrix = Matrix([1.0, 0.0, 0.0, 1.0, 0.0, 0.0]);

    /// Scales and turns around `origin`, then moves by `by`.
    pub(crate) fn moved(
        origin: [f64; 2],
        by: [f64; 2],
        degrees: f64,
        [scale_x, scale_y]: [f64; 2],
    ) -> Matrix {
        let (sin, cos) = degrees.to_radians().sin_cos();
        let [a, b, c, d] = [cos * scale_x, sin * scale_x, -sin * scale_y, cos * scale_y];
        let [x, y] = origin;
        Matrix([
            a,
            b,
            c,
            d,
            x + by[0] - a * x - c * y,
            y + by[1] - b * x - d * y,
        ])
    }
}

/// How an icon is coloured and stroked.
#[derive(Debug, Clone, PartialEq)]
pub struct Paint {
    /// Any SVG colour.
    pub color: String,
    /// The width of the lines, of the 24 units the icon is wide.
    pub stroke_width: f64,
    /// The width and height of the document.
    pub size: f64,
    /// Goes before the ids in the SVG. Give each icon its own when several are
    /// inlined in one document.
    pub ids: String,
}

impl Default for Paint {
    fn default() -> Self {
        Paint {
            color: "currentColor".into(),
            stroke_width: 1.5,
            size: 24.0,
            ids: String::new(),
        }
    }
}

/// One path of a [`Frame`].
#[derive(Debug, Clone, PartialEq)]
pub struct Shape {
    /// SVG path data.
    pub d: &'static str,
    /// Filled rather than stroked. Strokes have round caps and joins.
    pub filled: bool,
    /// As in SVG's `matrix(a b c d e f)`, inside of the frame's.
    pub matrix: [f64; 6],
    pub opacity: f64,
    /// The dash and gap of the stroke, and their offset.
    pub dashes: Option<([f64; 2], f64)>,
    /// A circle to leave out of the shape: its centre and radius.
    pub notch: Option<[f64; 3]>,
}

/// An icon at one moment, on a grid of 24 units. A motion can reach a little
/// outside of the grid.
#[derive(Debug, Clone, PartialEq)]
pub struct Frame {
    /// As in SVG's `matrix(a b c d e f)`.
    pub matrix: [f64; 6],
    /// The opacity of all shapes together.
    pub opacity: f64,
    pub shapes: Vec<Shape>,
}

fn round(value: f64) -> f64 {
    // Adding zero turns -0 into 0.
    (value * 1e4).round() / 1e4 + 0.0
}

fn place(out: &mut String, matrix: [f64; 6], opacity: f64) {
    if matrix != Matrix::IDENTITY.0 {
        let [a, b, c, d, e, f] = matrix.map(round);
        let _ = write!(out, r#" transform="matrix({a} {b} {c} {d} {e} {f})""#);
    }
    if opacity < 1.0 {
        let _ = write!(out, r#" opacity="{}""#, round(opacity));
    }
}

fn escape(text: &str) -> String {
    text.replace('&', "&amp;")
        .replace('"', "&quot;")
        .replace('<', "&lt;")
}

impl Frame {
    /// The frame as an SVG document.
    pub fn svg(&self, paint: &Paint) -> String {
        let size = paint.size;
        format!(
            r#"<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none">{}</svg>"#,
            self.elements(paint)
        )
    }

    /// What is inside the `<svg>` element.
    pub fn elements(&self, paint: &Paint) -> String {
        let color = escape(&paint.color);
        let ids = escape(&paint.ids);
        let mut out = String::new();
        if let Some([x, y, r]) = self.shapes.iter().find_map(|shape| shape.notch) {
            let (left, across) = (x - r, 2.0 * r);
            let _ = write!(
                out,
                r#"<defs><clipPath id="{ids}notch"><path clip-rule="evenodd" d="M-12-12H36V36H-12ZM{left} {y}a{r} {r} 0 1 0 {across} 0a{r} {r} 0 1 0 -{across} 0Z"/></clipPath></defs>"#
            );
        }
        out.push_str("<g");
        place(&mut out, self.matrix, self.opacity);
        out.push('>');
        for shape in &self.shapes {
            let _ = write!(out, r#"<path d="{}""#, shape.d);
            if shape.filled {
                let _ = write!(out, r#" fill="{color}""#);
            } else {
                let _ = write!(
                    out,
                    r#" stroke="{color}" stroke-width="{}" stroke-linecap="round" stroke-linejoin="round""#,
                    paint.stroke_width
                );
            }
            if let Some(([dash, gap], offset)) = shape.dashes {
                let _ = write!(out, r#" stroke-dasharray="{dash} {gap}""#);
                if offset != 0.0 {
                    let _ = write!(out, r#" stroke-dashoffset="{}""#, round(offset));
                }
            }
            if shape.notch.is_some() {
                let _ = write!(out, r#" clip-path="url(#{ids}notch)""#);
            }
            place(&mut out, shape.matrix, shape.opacity);
            out.push_str("/>");
        }
        out.push_str("</g>");
        out
    }
}
