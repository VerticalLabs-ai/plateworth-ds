import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "./utils";

type DSInputVariant = "default" | "plate" | "email";
type DSInputSize = "sm" | "md" | "hero";
type DSInputState = "default" | "invalid";
type DSInputSurface = "light" | "dark";

type DSInputProps = Omit<React.ComponentProps<"input">, "size"> & {
  variant?: DSInputVariant;
  size?: DSInputSize;
  state?: DSInputState;
  surface?: DSInputSurface;
  containerClassName?: string;
};

const defaultInputVariants = cva(
  "w-full min-w-0 outline-none transition-[color,box-shadow] selection:bg-[#030213] selection:text-white disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-8 rounded-md px-3 py-1 text-sm",
        md: "h-9 rounded-md px-3 py-1 text-base md:text-sm",
        hero: "h-10 rounded-md px-4 py-2 text-base",
      },
      state: {
        default:
          "border border-[rgba(0,0,0,0.1)] bg-[#f3f3f5] text-[oklch(0.145_0_0)] placeholder:text-[#717182]",
        invalid:
          "border border-[#d4183d] bg-[#f3f3f5] text-[oklch(0.145_0_0)] placeholder:text-[#717182] ring-[3px] ring-[#d4183d]/20",
      },
    },
    defaultVariants: {
      size: "md",
      state: "default",
    },
  },
);

const marketingWrapperVariants = cva("flex items-center w-full", {
  variants: {
    variant: {
      plate:
        "min-h-[48px] px-[14px] bg-[rgba(37,56,111,0.58)] border border-[rgba(255,255,255,0.12)] [box-shadow:inset_0_1px_0_rgba(255,255,255,0.04)]",
      email:
        "min-h-[48px] px-[14px] bg-[rgba(37,56,111,0.58)] border border-[rgba(255,255,255,0.12)] [box-shadow:inset_0_1px_0_rgba(255,255,255,0.04)] focus-within:border-[rgba(120,170,255,0.36)] transition-colors",
    },
  },
});

const plateInputClassName =
  "flex-1 min-w-0 w-full border-none bg-transparent text-white font-['UK_Number_Plate',sans-serif] text-[23px] font-medium leading-[1.05] tracking-[0.08em] uppercase text-center whitespace-nowrap py-[14px] min-h-[52px] outline-none [-webkit-font-smoothing:antialiased] [text-shadow:none] placeholder:font-['Plus_Jakarta_Sans',system-ui,sans-serif] placeholder:text-[19px] placeholder:font-medium placeholder:leading-[1.2] placeholder:tracking-[0.02em] placeholder:normal-case placeholder:text-center placeholder:text-[rgba(255,255,255,0.64)] placeholder:[text-shadow:none] max-[640px]:text-[20px] max-[640px]:min-h-[48px] max-[640px]:py-[14px] max-[640px]:placeholder:text-[16px] max-[480px]:text-[1.2rem] max-[480px]:min-h-[48px] max-[480px]:py-[14px] max-[480px]:placeholder:text-[0.92rem]";

const emailInputClassName =
  "w-full min-w-0 border-0 bg-transparent text-white text-[19px] font-medium leading-[1.3] text-center py-[12px] px-[16px] min-h-[52px] outline-none placeholder:text-center placeholder:text-[rgba(255,255,255,0.62)] max-[640px]:text-[16px] max-[640px]:py-[14px] max-[640px]:px-[16px] max-[640px]:min-h-[48px]";

function DSInput({
  className,
  containerClassName,
  variant = "default",
  size = "md",
  state = "default",
  surface = "light",
  type,
  autoCapitalize,
  autoComplete,
  spellCheck,
  maxLength,
  ...props
}: DSInputProps) {
  if (variant === "plate") {
    return (
      <div className={cn(marketingWrapperVariants({ variant }), containerClassName)}>
        <input
          className={cn(plateInputClassName, className)}
          type={type ?? "text"}
          autoCapitalize={autoCapitalize ?? "characters"}
          autoComplete={autoComplete ?? "off"}
          spellCheck={spellCheck ?? false}
          maxLength={maxLength ?? 8}
          {...props}
        />
      </div>
    );
  }

  if (variant === "email") {
    return (
      <div className={cn(marketingWrapperVariants({ variant }), containerClassName)}>
        <div className="flex-1 relative group min-w-0">
          <input className={cn(emailInputClassName, className)} type={type ?? "email"} {...props} />
        </div>
      </div>
    );
  }

  return (
    <input
      className={cn(
        defaultInputVariants({
          size,
          state,
          className,
        }),
        surface === "dark" &&
          "border-[rgba(255,255,255,0.12)] bg-[rgba(37,56,111,0.58)] text-white placeholder:text-[rgba(255,255,255,0.52)]",
      )}
      type={type}
      {...props}
    />
  );
}

export { DSInput };
export type { DSInputProps, DSInputSize, DSInputState, DSInputSurface, DSInputVariant };
