import { fileURLToPath } from "node:url";

import { addComponent, defineNuxtModule } from "@nuxt/kit";
import type { NuxtModule } from "@nuxt/schema";

import { icons } from "./icons.js";

export interface ModuleOptions {
  /** Goes before every component's name: `Hero` makes `<HeroBeakerIcon>`. */
  prefix: string;
}

const heroicons: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  defaults: { prefix: "" },
  meta: {
    compatibility: { nuxt: ">=3.0.0" },
    configKey: "heroiconsAnimated",
    name: "@heroicons-animated/nuxt",
  },
  setup({ prefix }, nuxt) {
    nuxt.options.build.transpile.push("@heroicons-animated/vue");
    for (const { component, name } of icons) {
      addComponent({
        export: "default",
        // Resolved from here: an app that installs the module needn't install
        // the Vue package too.
        filePath: fileURLToPath(
          import.meta.resolve(`@heroicons-animated/vue/${name}`)
        ),
        name: `${prefix}${component}`,
      });
    }
  },
});

export default heroicons;
