import type { Society } from "../types";

export type Accent = Society["accent"];

export function accentBg(accent: Accent) {
  switch (accent) {
    case "pink":
      return "bg-fuchsia-500/10 ring-fuchsia-200";
    case "cyan":
      return "bg-cyan-500/10 ring-cyan-200";
    case "violet":
      return "bg-violet-500/10 ring-violet-200";
    case "lime":
      return "bg-lime-500/10 ring-lime-200";
    case "amber":
      return "bg-amber-500/10 ring-amber-200";
    default:
      return "bg-gray-100 ring-gray-200";
  }
}

export function accentText(accent: Accent) {
  switch (accent) {
    case "pink":
      return "text-fuchsia-700";
    case "cyan":
      return "text-cyan-700";
    case "violet":
      return "text-violet-700";
    case "lime":
      return "text-lime-700";
    case "amber":
      return "text-amber-700";
    default:
      return "text-gray-700";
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
      return "bg-gray-400";
  }
}

