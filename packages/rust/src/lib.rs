//! Animated [Heroicons](https://heroicons.com) for any Rust program that can
//! draw SVG.
//!
//! There is a function for every icon, such as [`icons::heart`]. An [`Icon`]
//! gives the [`Frame`] at a time in its motion, and a [`Player`] keeps the
//! motion of one icon on screen.

mod frame;
mod icon;
/// A function for every icon.
#[rustfmt::skip]
pub mod icons;
mod player;

pub use frame::{Frame, Paint, Shape};
pub use icon::{Icon, State};
pub use icons::ALL;
pub use player::Player;

/// Finds an icon by its name, such as `arrow-path`. An executable that uses
/// this holds every icon.
pub fn by_name(name: &str) -> Option<&'static Icon> {
    ALL.binary_search_by(|icon| icon().name().cmp(name))
        .ok()
        .map(|index| ALL[index]())
}

/// Compiles the examples of the README.
#[cfg(doctest)]
#[doc = include_str!("../README.md")]
struct Readme;
