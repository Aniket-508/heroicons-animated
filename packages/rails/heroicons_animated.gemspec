# frozen_string_literal: true

require_relative "lib/heroicons_animated/version"

Gem::Specification.new do |spec|
  spec.name = "heroicons_animated"
  spec.version = HeroiconsAnimated::VERSION
  spec.authors = ["Aniket Pawar"]
  spec.summary = "Animated Heroicons for Rails"
  spec.description = "A view helper that renders animated Heroicons as inline SVG, moved by CSS alone."
  spec.homepage = "https://www.heroicons-animated.com"
  spec.license = "MIT"
  spec.required_ruby_version = ">= 3.0"
  spec.metadata = {
    "source_code_uri" => "https://github.com/Aniket-508/heroicons-animated/tree/main/packages/rails",
    "rubygems_mfa_required" => "true"
  }
  spec.files = Dir.chdir(__dir__) { Dir["lib/**/*", "app/**/*", "README.md", "LICENSE"] }
  spec.require_paths = ["lib"]
  spec.add_dependency "actionview", ">= 7.0"
  spec.add_dependency "railties", ">= 7.0"
end
