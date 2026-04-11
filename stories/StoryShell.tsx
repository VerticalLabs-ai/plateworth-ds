import type { ReactNode } from "react";

/** Marketing / composition only — app-like dark canvas (not used for primitives). */
export function StoryShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#030213] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-white antialiased">
      {/* Background system */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060B18] via-[#030213] to-black" />

        {/* subtle glow */}
        <div className="absolute top-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      {/* Content container */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">{children}</div>
    </div>
  );
}
