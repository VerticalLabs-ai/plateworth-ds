import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";

const storybookPackageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const storybookNodeModules = path.join(storybookPackageDir, "node_modules");
const requireFromStorybook = createRequire(path.join(storybookPackageDir, "package.json"));

function resolveStorybookDep(specifier: string): string {
  return requireFromStorybook.resolve(specifier);
}

/** DS components live beside this package; map shared deps to this package's node_modules. */
const componentDependencyAliases: Record<string, string> = {
  "@radix-ui/react-slot": resolveStorybookDep("@radix-ui/react-slot"),
  "class-variance-authority": resolveStorybookDep("class-variance-authority"),
  clsx: resolveStorybookDep("clsx"),
  "lucide-react": resolveStorybookDep("lucide-react"),
  "tailwind-merge": resolveStorybookDep("tailwind-merge"),
  tailwindcss: path.join(storybookNodeModules, "tailwindcss/index.css"),
  "tw-animate-css": path.join(storybookNodeModules, "tw-animate-css/dist/tw-animate.css"),
};

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-essentials", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    const { default: tailwindcss } = await import("@tailwindcss/vite");
    config.plugins = [...(config.plugins ?? []), tailwindcss()];

    config.resolve ??= {};
    const existingAlias = config.resolve.alias;
    if (Array.isArray(existingAlias)) {
      config.resolve.alias = [
        ...existingAlias,
        ...Object.entries(componentDependencyAliases).map(([find, replacement]) => ({ find, replacement })),
      ];
    } else {
      config.resolve.alias = {
        ...(existingAlias && typeof existingAlias === "object" ? existingAlias : {}),
        ...componentDependencyAliases,
      };
    }

    config.server ??= {};
    config.server.fs ??= {};
    const allow = new Set(config.server.fs.allow ?? []);
    allow.add(storybookPackageDir);
    allow.add(path.join(storybookPackageDir, "../components"));
    allow.add(path.join(storybookPackageDir, "../fonts"));
    config.server.fs.allow = [...allow];

    return config;
  },
};

export default config;
