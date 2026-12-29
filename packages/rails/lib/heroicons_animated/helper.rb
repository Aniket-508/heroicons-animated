# frozen_string_literal: true

require "action_view"

module HeroiconsAnimated
  module Helper
    # An animated Heroicon as inline SVG. Other options become attributes of
    # the <svg>, the way `tag` takes them.
    def heroicon(name, size: 24, color: "currentColor", stroke_width: 1.5, trigger: :hover, state: :idle, label: nil, **options)
      name = name.to_s.tr("_", "-")
      trigger = trigger.to_s
      state = state.to_s
      raise ArgumentError, "#{trigger.inspect} is not a trigger: use #{TRIGGERS.join(", ")}." unless TRIGGERS.include?(trigger)
      raise ArgumentError, "#{state.inspect} is not a state: use #{STATES.join(", ")}." unless STATES.include?(state)

      attributes = {
        xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24",
        fill: "none", stroke: color, "stroke-width": stroke_width, "stroke-linecap": "round", "stroke-linejoin": "round",
        "data-trigger": (trigger unless trigger == "hover"),
        "data-state": (state if state != "idle" && HeroiconsAnimated.states?(name))
      }
      attributes.merge!(label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" })
      attributes.merge!(options)
      attributes[:class] = ["heroicon", "heroicon-#{name}", options[:class]]

      content_tag(:svg, HeroiconsAnimated.body(name, state).html_safe, attributes)
    end
  end
end
