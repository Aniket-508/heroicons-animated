# frozen_string_literal: true

require "minitest/autorun"
require "rexml/document"
require "rails"
require "action_controller/railtie"
require "heroicons_animated"

class TestApp < Rails::Application
  config.eager_load = false
  config.logger = Logger.new(nil)
  config.secret_key_base = "test"
end
TestApp.initialize!

class HeroiconTest < Minitest::Test
  def render(erb)
    ApplicationController.render(inline: erb)
  end

  def svg(erb)
    REXML::Document.new(render(erb)).root
  end

  def test_defaults
    icon = svg('<%= heroicon "beaker" %>')
    assert_equal "heroicon heroicon-beaker", icon.attributes["class"]
    assert_equal "24", icon.attributes["width"]
    assert_equal "currentColor", icon.attributes["stroke"]
    assert_equal "true", icon.attributes["aria-hidden"]
    assert_nil icon.attributes["data-trigger"]
  end

  def test_options_and_other_attributes
    icon = svg('<%= heroicon :arrow_path, size: 32, color: "red", stroke_width: 2, trigger: :mount, label: %(A & "B"), class: "big", data: { test: "x" } %>')
    assert_equal "heroicon heroicon-arrow-path big", icon.attributes["class"]
    assert_equal "32", icon.attributes["height"]
    assert_equal "red", icon.attributes["stroke"]
    assert_equal "2", icon.attributes["stroke-width"]
    assert_equal "mount", icon.attributes["data-trigger"]
    assert_equal 'A & "B"', icon.attributes["aria-label"]
    assert_equal "img", icon.attributes["role"]
    assert_nil icon.attributes["aria-hidden"]
    assert_equal "x", icon.attributes["data-test"]
  end

  def test_a_state_only_if_the_icon_has_it
    assert_includes render('<%= heroicon "wrench", state: :working %>'), "ha-wrench-working"
    without = HeroiconsAnimated.names.find { |name| !HeroiconsAnimated.states?(name) }
    assert_nil svg("<%= heroicon '#{without}', state: :working %>").attributes["data-state"]
  end

  def test_every_icon_is_well_formed
    refute_empty HeroiconsAnimated.names
    HeroiconsAnimated.names.each do |name|
      HeroiconsAnimated::STATES.each { |state| svg("<%= heroicon '#{name}', state: '#{state}' %>") }
    end
  end

  def test_rejects_what_it_does_not_know
    ['"nope"', '"beaker", state: :nope', '"beaker", trigger: :nope'].each do |arguments|
      error = assert_raises(ActionView::Template::Error) { render("<%= heroicon #{arguments} %>") }
      assert_includes error.message, '"nope"'
    end
  end
end

class ApplicationController < ActionController::Base; end
