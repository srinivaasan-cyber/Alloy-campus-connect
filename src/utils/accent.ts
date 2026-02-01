import type { Society } from "../types";

export type Accent = Society["accent"];

export function accentBg(accent: Accent) {
  switch (accent) {
    case "pink":
      return "bg-fuchsia-500/15 ring-fuchsia-400/20";
    case "cyan":
      return "bg-cyan-500/15 ring-cyan-400/20";
    case "violet":
      return "bg-violet-500/15 ring-violet-400/20";
    case "lime":
      return "bg-lime-500/15 ring-lime-400/20";
    case "amber":
      return "bg-amber-500/15 ring-amber-400/20";
    default:
      return "bg-zinc-800/50 ring-white/10";
  }
}

export function accentText(accent: Accent) {
  switch (accent) {
    case "pink":
      return "text-fuchsia-200";
    case "cyan":
      return "text-cyan-200";
    case "violet":
      return "text-violet-200";
    case "lime":
      return "text-lime-200";
    case "amber":
      return "text-amber-200";
    default:
      return "text-zinc-200";
  }
}

export function accentDot(accent: Accent) {
  switch (accent) {
    case "pink":
      return "bg-fuchsia-400";
    case "cyan":
      return "bg-cyan-400";
    case "violet":
      return "bg-violet-400";
    case "lime":
      return "bg-lime-400";
    case "amber":
      return "bg-amber-400";
    default:
      return "bg-zinc-400";
  }
}

