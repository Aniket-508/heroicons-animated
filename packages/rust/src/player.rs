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
    calm: bool,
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

    /// Sets whether to keep still, for people who ask for less motion. A
    /// waiting or working icon then only fades in and out, and any other is at
    /// rest.
    pub fn set_calm(&mut self, calm: bool) {
        self.calm = calm;
    }

    fn fades(&self) -> bool {
        self.calm && matches!(self.state, State::Waiting | State::Working)
    }

    /// How far into its motion the icon is, or `None` when it is at rest.
    pub fn position(&self, icon: &Icon, now: f64) -> Option<f64> {
        if self.calm && !self.fades() {
            return None;
        }
        let at = (now - self.started?).max(0.0);
        icon.duration(self.state)
            .is_none_or(|end| at < end)
            .then_some(at)
    }

    /// The frame at `now`, and whether another one follows it.
    pub fn frame(&self, icon: &Icon, now: f64) -> (Frame, bool) {
        match self.position(icon, now) {
            Some(at) if self.fades() => {
                let opacity = icon.at(State::Waiting, at).opacity;
                let still = icon.still(self.state);
                (Frame { opacity, ..still }, true)
            }
            Some(at) => (icon.at(self.state, at), true),
            None => (icon.still(self.state), false),
        }
    }
}
