//! The component in an app, on NSH's engine without a window.

use std::sync::{Arc, Mutex};
use std::time::Duration;

use heroicons_animated_nsh::{IconState, heroicon, icons};
use nsh_core::MountItem;
use nsh_core::canvas::Drawing;
use nsh_core::platform::{Environment, Idiom, Os};
use nsh_core::prelude::*;
use nsh_core::time::Clock;
use nsh_engine::EngineConfig;
use nsh_testing::{Headless, windowed_root};

type Drawings = Arc<Mutex<Vec<Arc<Drawing>>>>;

const SECOND: Duration = Duration::from_secs(1);

/// Starts an app whose clock the test moves, and keeps what it draws from
/// after its first frame on.
fn open(config: EngineConfig) -> (Headless, Drawings) {
    let mut app = Headless::start(EngineConfig {
        clock: Clock::manual(std::time::SystemTime::UNIX_EPOCH),
        environment: Environment {
            os: Os::MacOs,
            idiom: Idiom::Desktop,
            ..config.environment
        },
        ..config
    })
    .unwrap();
    app.first_render().unwrap();
    app.run_for(Duration::from_millis(100)).unwrap();
    let drawings = Drawings::default();
    let kept = drawings.clone();
    app.observe(move |_, batch| {
        for item in &batch.items {
            if let MountItem::Canvas { drawing, .. } = item {
                kept.lock().unwrap().push(drawing.clone());
            }
        }
    });
    (app, drawings)
}

fn taken(drawings: &Drawings) -> usize {
    std::mem::take(&mut *drawings.lock().unwrap()).len()
}

#[component]
fn Icons() -> impl IntoElement {
    let state = signal(IconState::Idle);
    view()
        .child(text("Away"))
        .child(heroicon().icon(icons::arrow_path()).label("Refresh"))
        .child(heroicon().icon(icons::globe_alt()).state(state))
        .child(heroicon())
        .child(text("Work").on_press(move || state.set(IconState::Working)))
        .child(text("Finish").on_press(move || state.set(IconState::Done)))
}

fn icons_app() -> (Headless, Drawings) {
    open(EngineConfig::new(windowed_root::<Icons>()))
}

#[test]
fn a_hover_plays_once() {
    let (mut app, drawings) = icons_app();
    app.run_for(SECOND).unwrap();
    assert_eq!(taken(&drawings), 0, "at rest");
    app.hover("Refresh").unwrap();
    app.run_for(SECOND * 5).unwrap();
    assert!(taken(&drawings) > 10, "hovered");
    app.run_for(SECOND).unwrap();
    assert_eq!(taken(&drawings), 0, "at rest again");
}

#[test]
fn working_repeats_until_done() {
    let (mut app, drawings) = icons_app();
    app.press("Work").unwrap();
    app.run_for(SECOND * 20).unwrap();
    taken(&drawings);
    app.run_for(SECOND).unwrap();
    assert!(taken(&drawings) > 10, "working");
    app.press("Finish").unwrap();
    app.run_for(SECOND * 5).unwrap();
    assert!(taken(&drawings) > 5, "drawing the check");
    app.run_for(SECOND).unwrap();
    assert_eq!(taken(&drawings), 0, "done");
}

#[test]
fn less_motion_only_changes_the_drawing() {
    let (mut app, drawings) = icons_app();
    app.set_environment("less motion", |to| to.reduce_motion = true)
        .unwrap();
    app.run_for(SECOND).unwrap();
    taken(&drawings);
    app.hover("Refresh").unwrap();
    app.run_for(SECOND).unwrap();
    assert_eq!(taken(&drawings), 0);
    app.press("Finish").unwrap();
    app.run_for(SECOND).unwrap();
    assert_eq!(taken(&drawings), 1);
}

#[test]
fn an_app_in_tsx() {
    let sets = || vec![heroicons_animated_nsh::registry()];
    let bundle = nsh_testing::compile_tsx("tests/tsx/app.tsx", &sets()).unwrap();
    let (mut app, drawings) = open(EngineConfig {
        ui_sets: sets(),
        ..EngineConfig::new(bundle)
    });
    app.hover("Refresh").unwrap();
    app.run_for(SECOND * 5).unwrap();
    assert!(taken(&drawings) > 10, "hovering the icon");
    app.press("Finish").unwrap();
    app.run_for(SECOND * 5).unwrap();
    assert!(taken(&drawings) > 5, "drawing the check");
}
