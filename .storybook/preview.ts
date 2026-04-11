import type { Preview } from "@storybook/react";

/* App globals: @import chain in preview.css (fonts → tailwind → theme → plateworth-surfaces). */
import "./preview.css";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true,
    },
    backgrounds: {
      disable: true,
    },
    options: {
      storySort: {
        order: [
          "Design System",
          [
            "Foundations",
            ["DSFoundations"],
            "Primitives",
            ["DSButton", "DSInput", "DSCard", "DSContainer"],
            "Marketing",
            ["DSMarketingButtons", "DSCardShowcase", "DSWaitlistSection"],
          ],
        ],
      },
    },
  },
};

export default preview;
