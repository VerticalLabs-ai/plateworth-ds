import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const baseButtonClassName =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 outline-none transition-all disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const uiButtonVariants = cva(baseButtonClassName, {
  variants: {
    variant: {
      primary:
        "rounded-md bg-[#030213] text-white text-sm font-medium hover:bg-[#030213]/90 focus-visible:border-[#717182] focus-visible:ring-[3px] focus-visible:ring-[#717182]/50",
      destructive:
        "rounded-md bg-[#d4183d] text-white text-sm font-medium hover:bg-[#d4183d]/90 focus-visible:ring-[3px] focus-visible:ring-[#d4183d]/20 dark:bg-[#d4183d]/60",
      outline:
        "rounded-md border border-[rgba(0,0,0,0.1)] bg-white text-[oklch(0.145_0_0)] text-sm font-medium hover:bg-[#e9ebef] hover:text-[#030213]",
      secondary:
        "rounded-md bg-[oklch(0.95_0.0058_264.53)] text-[#030213] text-sm font-medium hover:opacity-80",
      ghost:
        "rounded-md text-[oklch(0.145_0_0)] text-sm font-medium hover:bg-[#e9ebef] hover:text-[#030213]",
      link: "text-[#030213] text-sm font-medium underline-offset-4 hover:underline",
      marketing:
        "rounded-[14px] bg-[#3b82f6] [background-image:linear-gradient(135deg,#1d4ed8,#2563eb_54%,#5ea8ff)] text-white font-semibold tracking-[0.01em] [box-shadow:0_10px_24px_rgba(37,99,235,0.34)] hover:[background-image:linear-gradient(135deg,#1e40af,#1d4ed8_54%,#3b82f6)] hover:[box-shadow:0_12px_26px_rgba(37,99,235,0.42)]",
      "marketing-soft":
        "rounded-[11px] border-0 bg-white text-[#0f0c29] text-[19px] font-medium tracking-[0.01em] [box-shadow:0_2px_12px_rgba(0,0,0,0.18)] hover:bg-[#eef2ff] hover:[box-shadow:0_6px_24px_rgba(0,0,0,0.22)]",
      modal:
        "w-full rounded-[14px] border-0 bg-white text-white text-[19px] font-medium leading-[1.2] tracking-[0.01em] [background:linear-gradient(135deg,#1d4ed8_0%,#2563eb_54%,#60a5fa_100%)] [box-shadow:0_18px_34px_rgba(37,99,235,0.28),inset_0_1px_0_rgba(255,255,255,0.18)] hover:-translate-y-px hover:brightness-[1.04] active:translate-y-0",
      rail:
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 ease-linear transition-all after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-[oklch(0.922_0_0)] group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize [[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize hover:group-data-[collapsible=offcanvas]:bg-[oklch(0.985_0_0)] group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full [[data-side=left][data-collapsible=offcanvas]_&]:-right-2 [[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
    },
    size: {
      sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
      md: "h-9 px-4 py-2 has-[>svg]:px-3",
      lg: "h-10 px-6 has-[>svg]:px-4",
      icon: "size-9",
      "marketing-md": "px-[13px] py-[18px] min-h-[50px]",
      "marketing-soft": "px-[clamp(20px,3vw,28px)] py-[clamp(12px,2vw,16px)]",
      modal: "px-[1.25rem] py-[0.95rem]",
      rail: "",
    },
    fullWidth: {
      true: "w-full",
      false: "",
    },
  },
  compoundVariants: [
    { variant: "primary", size: "icon", className: "rounded-md" },
    { variant: "outline", size: "icon", className: "rounded-md" },
    { variant: "secondary", size: "icon", className: "rounded-md" },
    { variant: "ghost", size: "icon", className: "rounded-md" },
    { variant: "destructive", size: "icon", className: "rounded-md" },
    { variant: "marketing", fullWidth: true, className: "disabled:opacity-70" },
  ],
  defaultVariants: {
    variant: "primary",
    size: "md",
    fullWidth: false,
  },
});

type DSButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof uiButtonVariants> & {
    asChild?: boolean;
    loading?: boolean;
  };

function DSButton({
  asChild = false,
  className,
  children,
  disabled,
  loading = false,
  size,
  variant,
  fullWidth,
  type,
  ...props
}: DSButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        uiButtonVariants({
          variant,
          size:
            size ??
            (variant === "marketing"
              ? "marketing-md"
              : variant === "marketing-soft"
                ? "marketing-soft"
                : variant === "modal"
                  ? "modal"
                  : variant === "rail"
                    ? "rail"
                    : "md"),
          fullWidth,
          className,
        }),
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      type={type ?? "button"}
      {...props}
    >
      {children}
    </Comp>
  );
}

export { DSButton, uiButtonVariants };
export type { DSButtonProps };
