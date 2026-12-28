use heroicons_animated::{by_name, icons, Paint, Player, State, ALL};

const STATES: [State; 5] = [
    State::Idle,
    State::Waiting,
    State::Working,
    State::Failed,
    State::Done,
];

#[test]
fn every_icon_is_found_by_name_and_moves() {
    assert!(ALL.len() > 300);
    for icon in ALL.iter().map(|icon| icon()) {
        assert_eq!(by_name(icon.name()), Some(icon));
        let end = icon.duration(State::Idle).unwrap();
        let still = icon.still(State::Idle);
        assert!(!still.shapes.is_empty());
        let moves = (1..20).any(|step| icon.at(State::Idle, end * f64::from(step) / 20.0) != still);
        assert!(moves, "{} does not move", icon.name());
        assert_eq!(icon.at(State::Idle, end), still, "{}", icon.name());
    }
    assert_eq!(by_name("nothing"), None);
}

#[test]
fn every_state_has_a_drawing_of_its_own() {
    let icons: Vec<_> = ALL.iter().map(|i| i()).filter(|i| i.has_states()).collect();
    assert_eq!(icons.len(), 24);
    for icon in icons {
        let stills = STATES.map(|state| icon.still(state).svg(&Paint::default()));
        for state in [State::Waiting, State::Failed, State::Done] {
            assert_ne!(stills[0], stills[state as usize], "{}", icon.name());
        }
        assert_eq!(icon.duration(State::Working), None);
        assert!(icon.duration(State::Done).is_some());
        for at in [0.0, 90.0, 333.0, 5000.0] {
            for state in STATES {
                let svg = icon.at(state, at).svg(&Paint::default());
                assert!(!svg.contains("NaN") && !svg.contains("inf"), "{svg}");
            }
        }
    }
}

#[test]
fn a_hover_plays_once_and_to_the_end() {
    let heart = icons::heart();
    let end = heart.duration(State::Idle).unwrap();
    let mut player = Player::default();
    assert!(!player.frame(heart, 0.0).1);
    player.hover(heart, true, 0.0);
    player.hover(heart, false, 10.0);
    let (frame, more) = player.frame(heart, end / 2.0);
    assert!(more);
    assert_ne!(frame, heart.still(State::Idle));
    assert_eq!(player.frame(heart, end), (heart.still(State::Idle), false));
}

#[test]
fn a_state_plays_instead_of_the_hover() {
    let globe = icons::globe_alt();
    let mut player = Player::default();
    player.set_state(globe, State::Working, 0.0);
    assert_eq!(player.position(globe, 1e6), Some(1e6));
    player.set_state(globe, State::Done, 1e6);
    player.hover(globe, true, 1e6 + 1.0);
    let end = 1e6 + globe.duration(State::Done).unwrap();
    assert_eq!(player.frame(globe, end), (globe.still(State::Done), false));
    player.set_state(globe, State::Idle, end);
    assert!(!player.frame(globe, end).1);
}

#[test]
fn an_icon_without_states_stays_idle() {
    let heart = icons::heart();
    let mut player = Player::default();
    player.set_state(heart, State::Working, 0.0);
    assert_eq!(player.frame(heart, 1.0), (heart.still(State::Idle), false));
    player.hover(heart, true, 2.0);
    assert!(player.frame(heart, 3.0).1);
}

#[test]
fn paint_is_escaped_and_ids_are_prefixed() {
    let paint = Paint {
        color: "\"><script>".into(),
        ids: "first-".into(),
        ..Paint::default()
    };
    let svg = icons::globe_alt().still(State::Done).svg(&paint);
    assert!(!svg.contains("<script"));
    assert!(svg.contains(r#"id="first-notch""#) && svg.contains("url(#first-notch)"));
}

#[test]
fn less_motion_leaves_only_a_fade() {
    let globe = icons::globe_alt();
    let mut player = Player::default();
    player.set_calm(true);
    player.hover(globe, true, 0.0);
    assert_eq!(
        player.frame(globe, 100.0),
        (globe.still(State::Idle), false)
    );
    for state in [State::Waiting, State::Working] {
        player.set_state(globe, state, 0.0);
        let (frame, more) = player.frame(globe, 900.0);
        let still = globe.still(state);
        assert!(more && frame.opacity < 0.5);
        assert_eq!((frame.matrix, frame.shapes), (still.matrix, still.shapes));
    }
    player.set_state(globe, State::Done, 0.0);
    assert_eq!(
        player.frame(globe, 100.0),
        (globe.still(State::Done), false)
    );
}
