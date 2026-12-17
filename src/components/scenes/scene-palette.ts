/* Palette and helpers for the header scenes (kept out of component files). */
import type { CSSProperties } from "react";
import { BIT_GREEN, BIT_GREEN_DEEP, BIT_GREEN_LIGHT } from "@/lib/bit-palette";
import { ROAD_SURFACE } from "../RoadBits";

export const C = {
  g: BIT_GREEN,
  gl: BIT_GREEN_LIGHT,
  gd: BIT_GREEN_DEEP,
  road: ROAD_SURFACE,
  ink: "#111113",
  star: "#e5fff5",
  steel: "#9ca3af",
  amber: "#f59e0b",
  orange: "#f97316",
  red: "#ef4444",
  sign: "#0b6b4b",
};

/** Inline style with the scene animation variables (--tx, --dur, ...). */
export const v = (vars: Record<string, string>): CSSProperties => vars as CSSProperties;
