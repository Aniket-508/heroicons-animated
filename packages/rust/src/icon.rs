use crate::frame::{Frame, Matrix, Shape};

/// What the thing an icon stands for is doing.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Hash)]
pub enum State {
    #[default]
    Idle,
    Waiting,
    Working,
    Failed,
    Done,
}

#[derive(Debug, Clone, Copy)]
pub(crate) enum Ease {
    Linear,
    InOut,
    Out,
}

impl Ease {
    fn at(self, t: f64) -> f64 {
        match self {
            Ease::Linear => t,
            Ease::InOut if t < 0.5 => 2.0 * t * t,
            Ease::InOut => 1.0 - 2.0 * (1.0 - t) * (1.0 - t),
            Ease::Out => 1.0 - (1.0 - t) * (1.0 - t),
        }
    }
}

/// Keyframes for any of the channels, all on the same `times`, which are evenly
/// spaced when empty. An empty channel stays at its rest value.
#[derive(Debug)]
pub(crate) struct Motion {
    pub(crate) rotate: &'static [f64],
    pub(crate) x: &'static [f64],
    pub(crate) y: &'static [f64],
    pub(crate) scale_x: &'static [f64],
    pub(crate) scale_y: &'static [f64],
    pub(crate) opacity: &'static [f64],
    /// How much of the stroke is drawn, 0 to 1.
    pub(crate) draw: &'static [f64],
    pub(crate) times: &'static [f64],
    /// Milliseconds, as is `delay`.
    pub(crate) duration: f64,
    pub(crate) delay: f64,
    pub(crate) loops: bool,
    pub(crate) ease: Ease,
}

impl Motion {
    pub(crate) const NONE: Motion = Motion {
        rotate: &[],
        x: &[],
        y: &[],
        scale_x: &[],
        scale_y: &[],
        opacity: &[],
        draw: &[],
        times: &[],
        duration: 0.0,
        delay: 0.0,
        loops: false,
        ease: Ease::InOut,
    };

    /// A channel's value `at` milliseconds in, or its last keyframe for `None`.
    fn sample(&self, values: &[f64], rest: f64, at: Option<f64>) -> f64 {
        let (Some(first), Some(last)) = (values.first(), values.last()) else {
            return rest;
        };
        let Some(at) = at else {
            return *last;
        };
        let mut progress = (at - self.delay) / self.duration;
        if progress <= 0.0 {
            return *first;
        }
        if self.loops {
            progress = progress.fract();
        } else if progress >= 1.0 {
            return *last;
        }
        let steps = values.len() - 1;
        let time = |index: usize| {
            let even = index as f64 / steps as f64;
            self.times.get(index).copied().unwrap_or(even)
        };
        let next = (1..steps)
            .find(|&index| progress < time(index))
            .unwrap_or(steps);
        let (from, to) = (time(next - 1), time(next));
        let t = ((progress - from) / (to - from)).clamp(0.0, 1.0);
        values[next - 1] + (values[next] - values[next - 1]) * self.ease.at(t)
    }

    fn matrix(&self, origin: [f64; 2], at: Option<f64>) -> Matrix {
        Matrix::moved(
            origin,
            [self.sample(self.x, 0.0, at), self.sample(self.y, 0.0, at)],
            self.sample(self.rotate, 0.0, at),
            [
                self.sample(self.scale_x, 1.0, at),
                self.sample(self.scale_y, 1.0, at),
            ],
        )
    }
}

#[derive(Debug)]
pub(crate) struct Part {
    pub(crate) d: &'static str,
    pub(crate) filled: bool,
    pub(crate) dashed: bool,
    /// Whether the drawing's notch is cut out of it.
    pub(crate) notched: bool,
    /// The pivot of its rotation and scale.
    pub(crate) origin: [f64; 2],
    /// The length of its longest subpath, for a part that draws in.
    pub(crate) length: f64,
    pub(crate) motion: Option<Motion>,
}

impl Part {
    pub(crate) const NONE: Part = Part {
        d: "",
        filled: false,
        dashed: false,
        notched: false,
        origin: CENTER,
        length: 0.0,
        motion: None,
    };
}

#[derive(Debug)]
pub(crate) struct Drawing {
    pub(crate) parts: &'static [Part],
    /// The whole icon's motion, around its centre.
    pub(crate) motion: Option<Motion>,
    /// A circle kept clear around a state's mark: its centre and radius.
    pub(crate) notch: Option<[f64; 3]>,
}

const CENTER: [f64; 2] = [12.0, 12.0];

impl Drawing {
    fn motions(&self) -> impl Iterator<Item = &Motion> {
        let parts = self.parts.iter().filter_map(|part| part.motion.as_ref());
        self.motion.iter().chain(parts)
    }
}

/// An animated icon, on a grid of 24 units.
#[derive(Debug)]
pub struct Icon {
    pub(crate) name: &'static str,
    pub(crate) idle: Drawing,
    pub(crate) states: Option<&'static [Drawing; 4]>,
}

impl PartialEq for Icon {
    fn eq(&self, other: &Self) -> bool {
        self.name == other.name
    }
}

impl Icon {
    /// The icon's name, such as `arrow-path`.
    pub fn name(&self) -> &'static str {
        self.name
    }

    /// Whether the icon has drawings for the states other than idle. Without
    /// them it looks idle in every state.
    pub fn has_states(&self) -> bool {
        self.states.is_some()
    }

    /// The state the icon shows when it is given `state`.
    pub(crate) fn shown(&self, state: State) -> State {
        if self.has_states() {
            state
        } else {
            State::Idle
        }
    }

    fn drawing(&self, state: State) -> &Drawing {
        let index = match state {
            State::Idle => return &self.idle,
            State::Waiting => 0,
            State::Working => 1,
            State::Failed => 2,
            State::Done => 3,
        };
        self.states.map_or(&self.idle, |states| &states[index])
    }

    /// How long the motion in `state` takes, in milliseconds, or `None` when it
    /// repeats.
    pub fn duration(&self, state: State) -> Option<f64> {
        let mut end: f64 = 0.0;
        for motion in self.drawing(state).motions() {
            if motion.loops {
                return None;
            }
            end = end.max(motion.delay + motion.duration);
        }
        Some(end)
    }

    /// The icon at rest in `state`.
    pub fn still(&self, state: State) -> Frame {
        self.frame(state, None)
    }

    /// The icon `at` milliseconds into its motion in `state`.
    pub fn at(&self, state: State, at: f64) -> Frame {
        let over = self.duration(state).is_some_and(|end| at >= end);
        self.frame(state, (!over).then_some(at))
    }

    fn frame(&self, state: State, at: Option<f64>) -> Frame {
        let drawing = self.drawing(state);
        // An idle icon rests as it is drawn, wherever its motion ends.
        let resting = self.shown(state) == State::Idle && at.is_none();
        let motion = drawing.motion.as_ref().filter(|_| !resting);
        let shapes = drawing.parts.iter().filter_map(|part| {
            let motion = part.motion.as_ref();
            let drawn = motion.map_or(1.0, |m| m.sample(m.draw, 1.0, at));
            let opacity = motion.map_or(1.0, |m| m.sample(m.opacity, 1.0, at));
            if drawn <= 0.0 || opacity <= 0.0 {
                return None;
            }
            let dashes = if part.dashed {
                Some(([1.5, 3.0], 0.0))
            } else if drawn < 1.0 {
                Some(([part.length; 2], part.length * (1.0 - drawn)))
            } else {
                None
            };
            Some(Shape {
                d: part.d,
                filled: part.filled,
                matrix: motion
                    .map_or(Matrix::IDENTITY, |m| m.matrix(part.origin, at))
                    .0,
                opacity,
                dashes,
                notch: drawing.notch.filter(|_| part.notched),
            })
        });
        Frame {
            matrix: motion.map_or(Matrix::IDENTITY, |m| m.matrix(CENTER, at)).0,
            opacity: motion.map_or(1.0, |m| m.sample(m.opacity, 1.0, at)),
            shapes: shapes.collect(),
        }
    }
}
