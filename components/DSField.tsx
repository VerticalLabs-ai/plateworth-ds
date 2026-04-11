import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "./utils";

type DSFieldTone = "light" | "dark";
type DSFieldAlign = "left" | "center";

type DSFieldProps = React.ComponentProps<"div"> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  tone?: DSFieldTone;
  align?: DSFieldAlign;
};

const fieldLabelVariants = cva(
  "text-[0.78rem] font-semibold tracking-[0.04em]",
  {
    variants: {
      tone: {
        light: "text-slate-600",
        dark: "text-[rgba(255,255,255,0.72)]",
      },
      align: {
        left: "text-left",
        center: "text-center",
      },
    },
    defaultVariants: {
      tone: "dark",
      align: "center",
    },
  },
);

function DSField({
  align = "center",
  children,
  className,
  error,
  hint,
  label,
  tone = "dark",
  ...props
}: DSFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {label ? (
        <div className={cn("flex", align === "center" ? "justify-center" : "justify-start")}>
          <span className={cn(fieldLabelVariants({ tone, align }))}>{label}</span>
        </div>
      ) : null}
      {children}
      {hint ? (
        <p
          className={cn(
            "text-[0.82rem] leading-[1.5]",
            tone === "dark" ? "text-[rgba(255,255,255,0.4)]" : "text-slate-500",
            align === "center" ? "text-center" : "text-left",
          )}
        >
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="mt-[-2px] pl-[2px] text-[0.75rem] leading-[1.35] text-[rgb(253_164_175_/_0.95)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export { DSField };
export type { DSFieldAlign, DSFieldProps, DSFieldTone };
