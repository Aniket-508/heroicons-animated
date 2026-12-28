//! Animated [Heroicons](https://heroicons.com) for Native Shell apps.
//!
//! [`Heroicon`] shows an icon and plays its motion while the mouse is over it.
//! [`icons`] has a function for every icon.

mod draw;
mod source;

pub use heroicons_animated::icons;
pub use source::Source;

use std::cell::RefCell;
use std::rc::Rc;
use std::time::Duration;

use heroicons_animated::{Frame, Player, State};

use nsh_core::element::{Painter, Prop, SharedString};
use nsh_core::prelude::*;
use nsh_core::{Color, time};

/// What the thing an icon stands for is doing.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, PropEnum)]
pub enum IconState {
    #[default]
    Idle,
    Waiting,
    Working,
    Failed,
    Done,
}

impl From<IconState> for State {
    fn from(state: IconState) -> Self {
        match state {
            IconState::Idle => State::Idle,
            IconState::Waiting => State::Waiting,
            IconState::Working => State::Working,
            IconState::Failed => State::Failed,
            IconState::Done => State::Done,
        }
    }
}

/// The props of [`Heroicon`].
#[derive(Debug, Clone, PartialEq, Props)]
pub struct HeroiconProps {
    /// The icon's name, such as `"arrow-path"`.
    ///
    /// # Rust
    ///
    /// One of the functions of [`icons`]: `.icon(icons::arrow_path())`.
    pub icon: Prop<Source>,
    /// Its width and height in points.
    #[prop(default = 24.0)]
    pub size: Prop<f32>,
    /// The width of its lines, of the 24 units the icon is wide.
    #[prop(default = 1.5)]
    pub stroke_width: Prop<f32>,
    /// Its colour; left out, that of the text around it.
    pub color: Prop<Option<Hsla>>,
    /// What the thing the icon stands for is doing. An icon that is not idle
    /// does not follow the mouse.
    #[prop(default)]
    pub state: Prop<IconState>,
    /// Plays the motion when it turns `true`, for a button around the icon;
    /// left out, the motion follows the mouse over the icon.
    pub hover: Prop<Option<bool>>,
    /// What screen readers say for an icon that stands alone; left out, the
    /// icon is hidden from them.
    pub label: Prop<Option<SharedString>>,
}

/// An animated Heroicon.
#[component]
pub fn Heroicon(props: HeroiconProps) -> impl IntoElement {
    let HeroiconProps {
        icon,
        size,
        stroke_width,
        color,
        state,
        hover,
        label,
    } = props;
    let start = time::now();
    let since = move |at: time::Instant| {
        at.checked_duration_since(start)
            .unwrap_or(Duration::ZERO)
            .as_secs_f64()
            * 1000.0
    };
    let over = signal(false);
    // The time of the frame on screen, and whether the next one is asked for.
    let now = signal(0.0_f64);
    let waiting = stored(false);
    let player = Rc::new(RefCell::new((Source::default(), Player::default())));

    let playing = player.clone();
    let frame = computed(move || {
        let at = now.get();
        match icon.get().0 {
            Some(icon) => playing.borrow().1.frame(icon, at),
            None => {
                let nothing = Frame {
                    matrix: [1.0, 0.0, 0.0, 1.0, 0.0, 0.0],
                    opacity: 1.0,
                    shapes: Vec::new(),
                };
                (nothing, false)
            }
        }
    });
    effect(move || {
        let source = icon.get();
        let state = state.get().into();
        let hovered = hover.get().unwrap_or_else(|| over.get());
        let still = reduce_motion();
        // A display frame may have begun a little before what it brings.
        let at = since(time::now()).max(untracked(|| now.get()));
        if let Some(icon) = source.0 {
            let (of, player) = &mut *player.borrow_mut();
            if *of != source {
                *of = source;
                *player = Player::default();
            }
            player.set_state(icon, state, at);
            player.hover(icon, hovered, at);
            if still {
                player.rest();
            }
        }
        now.set(at);
    });
    // Asks for a frame after each one that is not the last.
    effect(move || {
        now.get();
        if !frame.with(|(_, moving)| *moving) || waiting.replace(true) {
            return;
        }
        request_animation_frame(move |at| {
            waiting.replace(false);
            now.set(since(at).max(now.get_untracked()));
        });
    });

    let units = move |units: f64| px((f64::from(size.get()) * units / 24.0) as f32);
    let sheet = canvas(move || {
        let scale = f64::from(size.get()) / 24.0;
        let color = color.get().map(Color::from);
        frame.with(|(frame, _)| {
            Painter::from(draw::draw(frame, scale, stroke_width.get().into(), color))
        })
    })
    .absolute()
    .left(move || units(-draw::MARGIN))
    .top(move || units(-draw::MARGIN))
    .size(move || units(24.0 + 2.0 * draw::MARGIN))
    .opacity(move || frame.with(|(frame, _)| frame.opacity as f32));
    view()
        .size(move || px(size.get()))
        .flex_shrink_0()
        .on_mouse_enter(move |_: &MouseEvent| over.set(true))
        .on_mouse_leave(move |_: &MouseEvent| over.set(false))
        .accessible(move || label.get().is_some())
        .accessibility_elements_hidden(move || label.get().is_none())
        .role(AccessibilityRole::Image)
        .label(move || label.get().unwrap_or_default())
        .child(sheet)
}

/// What TSX imports from `heroicons-animated-nsh`.
#[native_module("heroicons-animated-nsh")]
fn native(registry: &mut Registry) {
    registry.register::<Heroicon>();
}

/// Compiles the examples of the README.
#[cfg(doctest)]
#[doc = include_str!("../README.md")]
struct Readme;
