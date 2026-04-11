import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "./utils";

type DSCardVariant =
  | "standard"
  | "marketing-light"
  | "marketing-dark-network"
  | "marketing-dark-sell"
  | "glass"
  | "capture"
  | "nav"
  | "modal"
  | "legal-hero"
  | "legal-section";

type DSCardSize = "auto" | "short" | "md" | "tall";
type DSCardState = "default" | "hoverable";

type DSCardProps = React.ComponentProps<"div"> & {
  variant?: DSCardVariant;
  size?: DSCardSize;
  state?: DSCardState;
};

type DSCardOverlayVariant =
  | "bento-glow-primary"
  | "bento-glow-secondary"
  | "bento-glow-hover"
  | "phone-glow-top-right"
  | "phone-glow-bottom-left"
  | "plate-under-glow";

type DSCardOverlayProps = React.ComponentProps<"div"> & {
  variant: DSCardOverlayVariant;
};

const cardVariants = cva("relative", {
  variants: {
    variant: {
      standard:
        "flex flex-col gap-6 rounded-xl border border-[rgba(0,0,0,0.1)] bg-white text-[oklch(0.145_0_0)]",
      "marketing-light":
        "flex h-full flex-col overflow-hidden rounded-2xl bg-white sm:rounded-[20px] [border:1px_solid_rgba(100,130,220,0.12)] [box-shadow:0_2px_0_0_rgba(100,130,255,0.08),0_4px_20px_rgba(20,40,100,0.1),0_1px_3px_rgba(0,0,0,0.06)]",
      "marketing-dark-network":
        "flex h-full flex-col overflow-hidden rounded-2xl text-white sm:rounded-[20px] [background:linear-gradient(160deg,#05101f_0%,#0b1c37_34%,#10264c_66%,#081528_100%)] [box-shadow:0_4px_24px_rgba(0,0,0,0.35),0_0_0_1px_rgba(96,165,250,0.14)]",
      "marketing-dark-sell":
        "flex h-full flex-col overflow-hidden rounded-2xl text-white sm:rounded-[20px] [background:linear-gradient(160deg,#05101f_0%,#0b1c37_34%,#10264c_66%,#081528_100%)] [box-shadow:0_4px_24px_rgba(0,0,0,0.35),0_0_0_1px_rgba(96,165,250,0.15)]",
      glass:
        "h-full rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-[8px] sm:p-8",
      capture:
        "w-full rounded-[22px] border border-[rgba(255,255,255,0.14)] bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.075))] p-4 [backdrop-filter:blur(20px)] [box-shadow:0_18px_40px_rgba(4,12,28,0.24),inset_0_1px_0_rgba(255,255,255,0.08)]",
      nav:
        "rounded-[22px] border border-white/10 bg-[rgba(8,18,36,0.74)] px-3 py-2.5 [backdrop-filter:blur(16px)] [box-shadow:0_12px_32px_rgba(6,11,24,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-4 sm:py-3 md:px-5",
      modal:
        "flex w-full max-w-[30rem] flex-col items-center gap-5 rounded-[1.75rem] border border-[rgba(147,197,253,0.2)] bg-[linear-gradient(180deg,rgba(10,25,52,0.94)_0%,rgba(6,17,36,0.92)_100%)] px-6 py-8 text-white [box-shadow:0_32px_80px_rgba(2,8,23,0.55),inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(59,130,246,0.08)]",
      "legal-hero":
        "rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-6 py-[26px] [backdrop-filter:blur(14px)] [box-shadow:0_20px_60px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.05)]",
      "legal-section":
        "rounded-[20px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] px-[22px] pt-[22px] pb-[20px]",
    },
    size: {
      auto: "",
      short: "min-h-[220px]",
      md: "min-h-[240px]",
      tall: "min-h-[280px]",
    },
    state: {
      default: "",
      hoverable:
        "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1",
    },
  },
  compoundVariants: [
    {
      variant: "marketing-light",
      state: "hoverable",
      className:
        "hover:[box-shadow:0_12px_40px_rgba(20,40,120,0.16),0_2px_0_0_rgba(100,130,255,0.15),0_0_0_1px_rgba(100,140,255,0.16)]",
    },
    {
      variant: "glass",
      state: "hoverable",
      className: "hover:border-[rgba(59,130,246,0.2)]",
    },
  ],
  defaultVariants: {
    variant: "standard",
    size: "auto",
    state: "default",
  },
});

const cardOverlayVariants = cva("pointer-events-none absolute rounded-full", {
  variants: {
    variant: {
      "bento-glow-primary":
        "left-[5%] bottom-[10%] h-[45%] w-[45%] [background:radial-gradient(circle,rgba(59,130,246,0.14)_0%,transparent_70%)] blur-[30px]",
      "bento-glow-secondary":
        "right-0 bottom-[5%] h-[40%] w-[40%] [background:radial-gradient(circle,rgba(99,102,241,0.1)_0%,transparent_70%)] blur-[25px]",
      "bento-glow-hover":
        "left-[20%] bottom-[5%] h-[50%] w-[60%] opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(circle,rgba(96,165,250,0.16)_0%,transparent_70%)] blur-[40px]",
      "phone-glow-top-right":
        "-right-10 -top-10 h-48 w-48 z-0 [background:radial-gradient(circle,rgba(140,200,255,0.25)_0%,transparent_70%)] blur-[20px]",
      "phone-glow-bottom-left":
        "-left-10 bottom-10 h-36 w-36 z-0 opacity-50 [background:radial-gradient(circle,rgba(140,200,255,0.25)_0%,transparent_70%)] blur-[20px]",
      "plate-under-glow":
        "inset-0 rounded-md [background:radial-gradient(ellipse_140%_80%_at_50%_50%,rgba(80,100,255,0.18)_0%,transparent_70%)] blur-[14px] scale-[1.3]",
    },
  },
});

function DSCard({
  className,
  variant = "standard",
  size = "auto",
  state = "default",
  ...props
}: DSCardProps) {
  return (
    <div className={cn(cardVariants({ variant, size, state, className }))} {...props} />
  );
}

function DSCardOverlay({
  className,
  variant,
  ...props
}: DSCardOverlayProps) {
  return <div className={cn(cardOverlayVariants({ variant, className }))} {...props} />;
}

function DSCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 data-[with-action=true]:grid-cols-[1fr_auto]",
        className,
      )}
      {...props}
    />
  );
}

function DSCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <h4 className={cn("leading-none", className)} {...props} />
  );
}

function DSCardDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <p className={cn("text-[#717182]", className)} {...props} />;
}

function DSCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)} {...props} />
  );
}

function DSCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("px-6 [&:last-child]:pb-6", className)} {...props} />;
}

function DSCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex items-center px-6 pb-6", className)} {...props} />;
}

export {
  DSCard,
  DSCardAction,
  DSCardContent,
  DSCardDescription,
  DSCardFooter,
  DSCardHeader,
  DSCardOverlay,
  DSCardTitle,
};
export type { DSCardOverlayProps, DSCardOverlayVariant, DSCardProps, DSCardSize, DSCardState, DSCardVariant };
