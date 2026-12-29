# frozen_string_literal: true

require "json"
require_relative "heroicons_animated/version"
require_relative "heroicons_animated/helper"
require_relative "heroicons_animated/engine" if defined?(Rails::Engine)

module HeroiconsAnimated
  STATES = %w[idle waiting working failed done].freeze
  TRIGGERS = %w[hover mount none].freeze
  ICONS = JSON.parse(File.read(File.join(__dir__, "heroicons_animated/icons.json"))).freeze
  private_constant :ICONS

  module_function

  def names
    ICONS.keys
  end

  def states?(name)
    icon(name).key?("states")
  end

  # The drawing inside the SVG, in a state if the icon has it.
  def body(name, state = "idle")
    data = icon(name)
    data.dig("states", state.to_s) || data["body"]
  end

  def icon(name)
    ICONS.fetch(name.to_s) { raise ArgumentError, "There is no Heroicon named #{name.to_s.inspect}." }
  end
  private_class_method :icon
end
