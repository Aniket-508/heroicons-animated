use crate::{Frame, Icon, State};

/// The motion of one icon on screen. Times are milliseconds on any clock that
/// does not go back.
///
/// An idle icon plays its motion once from the moment it is hovered, to the
/// end even when the hover is over before. In any other state it plays the
/// motion of that state, and hovering it does nothing.
#[derive(Debug, Clone, Copy, Default)]
pub struct Player {
    state: State,
    hovered: bool,
    started: Option<f64>,
}

impl Player {
    /// Turns the hover on or off at `now`.
    pub fn hover(&mut self, icon: &Icon, hovered: bool, now: f64) {
        let entered = hovered && !self.hovered;
        self.hovered = hovered;
        if entered && self.state == State::Idle {
            self.play(icon, now);
        }
    }

    /// Plays the icon's motion from its start, unless it is still playing.
    pub fn play(&mut self, icon: &Icon, now: f64) {
        if self.position(icon, now).is_none() {
            self.started = Some(now);
        }
    }

    /// Shows the icon in `state` from `now` on. An icon without states stays
    /// idle.
    pub fn set_state(&mut self, icon: &Icon, state: State, now: f64) {
        let state = icon.shown(state);
        if state != self.state {
            self.state = state;
            self.started = (state != State::Idle).then_some(now);
        }
    }

    /// Ends the motion, leaving the icon at rest in its state.
    pub fn rest(&mut self) {
        self.started = None;
    }

    /// How far into its motion the icon is, or `None` when it is at rest.
    pub fn position(&self, icon: &Icon, now: f64) -> Option<f64> {
        let at = (now - self.started?).max(0.0);
        icon.duration(self.state)
            .is_none_or(|end| at < end)
            .then_some(at)
    }

    /// The frame at `now`, and whether another one follows it.
    pub fn frame(&self, icon: &Icon, now: f64) -> (Frame, bool) {
        match self.position(icon, now) {
            Some(at) => (icon.at(self.state, at), true),
            None => (icon.still(self.state), false),
        }
    }
}
