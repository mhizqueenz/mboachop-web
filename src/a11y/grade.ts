// Exercise 1: grade a colour pair against the WCAG thresholds.
import { contrast } from "./contrast.ts";

export type Level =
  | "AAA"
  | "AA"
  | "AA large text only"
  | "fail";

export interface Grade {
  ratio: number;
  level: Level;
}

export function grade(fg: string, bg: string): Grade {
  const ratio = Math.round(contrast(fg, bg) * 100) / 100;

  const level: Level =
    ratio >= 7
      ? "AAA"
      : ratio >= 4.5
        ? "AA"
        : ratio >= 3
          ? "AA large text only"
          : "fail";

  return { ratio, level };
}