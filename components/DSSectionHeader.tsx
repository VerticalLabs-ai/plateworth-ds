import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "./utils";

type DSSectionHeaderTone = "light" | "dark";
type DSSectionHeaderAlign = "left" | "center";
type DSSectionHeaderSize = "hero" | "section" | "founder";

type DSSectionHeaderProps = React.ComponentProps<"div"> & {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: DSSectionHeaderTone;
  align?: DSSectionHeaderAlign;
  size?: DSSectionHeaderSize;
};

const titleVariants = cva(
  "font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] font-black tracking-[-0.05em] text-balance",
  {
    variants: {
      tone: {
        light: "text-slate-900",
        dark: "text-white",
      },
      size: {
        hero: "text-4xl sm:text-5xl lg:text-6xl leading-tight",
        section: "text-4xl sm:text-5xl lg:text-6xl leading-tight",
        founder: "text-4xl sm:text-5xl leading-tight",
      },
      align: {
        left: "text-left",
        center: "text-center",
      },
    },
    defaultVariants: {
      tone: "dark",
      size: "section",
      align: "center",
    },
  },
);

function DSSectionHeader({
  align = "center",
  className,
  description,
  eyebrow,
  size = "section",
  title,
  tone = "dark",
  ...props
}: DSSectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto" : "",
        size === "hero" ? "max-w-[560px]" : "max-w-4xl",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 text-xs font-semibold uppercase tracking-[0.18em] sm:text-sm",
            tone === "dark" ? "text-blue-300/65" : "text-slate-500",
            align === "center" ? "text-center" : "text-left",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn(titleVariants({ tone, size, align }), "px-1")}>{title}</h2>
      {description ? (
        <p
          className={cn(
            "mt-4 px-1 text-base leading-[1.6] text-pretty sm:text-lg lg:text-[22px]",
            tone === "dark" ? "text-blue-100/45" : "text-slate-500",
            align === "center" ? "mx-auto text-center" : "text-left",
            size !== "hero" ? "max-w-2xl" : "",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export { DSSectionHeader };
export type { DSSectionHeaderAlign, DSSectionHeaderProps, DSSectionHeaderSize, DSSectionHeaderTone };
