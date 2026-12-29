# frozen_string_literal: true

module HeroiconsAnimated
  class Engine < ::Rails::Engine
    initializer "heroicons_animated.helper" do
      ActiveSupport.on_load(:action_view) { include HeroiconsAnimated::Helper }
    end

    initializer "heroicons_animated.assets" do |app|
      # Propshaft serves every file on its path; Sprockets has to be told.
      app.config.assets.precompile += ["heroicons-animated.css"] if app.config.respond_to?(:assets)
    end
  end
end
