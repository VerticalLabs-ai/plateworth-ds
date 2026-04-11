import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "./utils";

type DSContainerWidth =
  | "hero"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl"
  | "7xl"
  | "1200"
  | "legal";

type DSContainerPadding = "none" | "nav" | "hero" | "page";
type DSContainerAlign = "left" | "center";

type DSSectionSpacing = "none" | "founder" | "pain" | "value" | "free" | "cta";
type DSSectionTheme = "none" | "dark" | "light";

type DSContainerProps = React.ComponentProps<"div"> & {
  width?: DSContainerWidth;
  padding?: DSContainerPadding;
  align?: DSContainerAlign;
};

type DSSectionProps = React.ComponentProps<"section"> & {
  spacing?: DSSectionSpacing;
  theme?: DSSectionTheme;
};

const containerVariants = cva("w-full min-w-0", {
  variants: {
    width: {
      hero: "mx-auto max-w-[900px]",
      "3xl": "mx-auto max-w-3xl",
      "4xl": "mx-auto max-w-4xl",
      "5xl": "mx-auto max-w-5xl",
      "6xl": "mx-auto max-w-6xl",
      "7xl": "mx-auto max-w-7xl",
      "1200": "mx-auto max-w-[1200px]",
      legal: "mx-auto max-w-[860px]",
    },
    padding: {
      none: "",
      nav: "px-0",
      hero: "px-4 sm:px-6 md:px-8",
      page: "px-4 sm:px-6 md:px-10 lg:px-20",
    },
    align: {
      left: "",
      center: "text-center",
    },
  },
  defaultVariants: {
    width: "6xl",
    padding: "page",
    align: "left",
  },
});

const sectionVariants = cva("relative overflow-hidden", {
  variants: {
    spacing: {
      none: "",
      founder: "py-14 sm:py-20 md:py-24",
      pain: "py-16 sm:py-24 md:py-36",
      value: "py-20 sm:py-28 md:py-36",
      free: "py-20 sm:py-28 md:py-36",
      cta: "py-20 sm:py-24 md:py-32 lg:py-36",
    },
    theme: {
      none: "",
      dark: "bg-[#060B18] text-white",
      light: "text-slate-900",
    },
  },
  compoundVariants: [
    {
      spacing: "pain",
      theme: "light",
      className: "px-4 sm:px-6 md:px-10 lg:px-20",
    },
  ],
  defaultVariants: {
    spacing: "none",
    theme: "none",
  },
});

function DSContainer({
  className,
  width = "6xl",
  padding = "page",
  align = "left",
  ...props
}: DSContainerProps) {
  return (
    <div
      className={cn(containerVariants({ width, padding, align, className }))}
      {...props}
    />
  );
}

function DSSection({
  className,
  spacing = "none",
  theme = "none",
  ...props
}: DSSectionProps) {
  return (
    <section
      className={cn(sectionVariants({ spacing, theme, className }))}
      {...props}
    />
  );
}

export { DSContainer, DSSection };
export type {
  DSContainerAlign,
  DSContainerPadding,
  DSContainerProps,
  DSContainerWidth,
  DSSectionProps,
  DSSectionSpacing,
  DSSectionTheme,
};
