use heroicons_animated::{ALL, Icon, by_name};
use nsh_core::element::{JsHost, JsIn, JsOwned, JsValue, PropError, SharedString, TsTypes};

/// The icon a component is given: `icons::heart()` in Rust, or its name in TSX.
#[derive(Debug, Clone, Default, PartialEq)]
pub struct Source(pub(crate) Option<&'static Icon>);

impl From<&'static Icon> for Source {
    fn from(icon: &'static Icon) -> Self {
        Source(Some(icon))
    }
}

impl JsValue for Source {
    fn ts_type(_: &mut TsTypes) -> String {
        let names = ALL.iter().map(|icon| format!("\"{}\"", icon().name()));
        names.collect::<Vec<_>>().join(" | ")
    }

    fn from_js(value: JsIn<'_>) -> Result<Self, PropError> {
        let name = SharedString::from_js(value)?;
        match by_name(&name) {
            Some(icon) => Ok(icon.into()),
            None => Err(value.expected("the name of an icon")),
        }
    }

    fn to_js<'a>(&self, host: &'a dyn JsHost) -> Result<JsOwned<'a>, PropError> {
        SharedString::from(self.0.map_or("", Icon::name)).to_js(host)
    }
}
