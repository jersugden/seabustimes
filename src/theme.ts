import {
  createBox,
  createRestyleComponent,
  createText,
  createTheme,
  createVariant,
  useTheme as useRestyleTheme,
  type VariantProps,
} from "@shopify/restyle";
import type { ComponentProps } from "react";

// ── Runna-inspired design system ─────────────────────────────────────────────
// Dark-first and athletic: a deep Indigo-tinted blue-black canvas (#0E0E16, not
// neutral), Sora's technical geometry, and a disciplined two-colour brand —
// Runna Indigo (#4F46E5) for structure, Runna Lime (#C2F94E) for action/"go".
// The "next sailing" is the focal block: an Indigo gradient session card with a
// faint indigo glow and a Lime accent. Countdown stays white at rest, shifts to
// Tempo amber under 5 min and Intervals coral under 1 min (Runna's semantic
// warning/error hues). Lime is action-only and never a large text colour on dark.

// Sora weights loaded via @expo-google-fonts/sora in App.tsx.
const FONT = {
  regular: "Sora_400Regular",
  semibold: "Sora_600SemiBold",
  bold: "Sora_700Bold",
  extrabold: "Sora_800ExtraBold",
} as const;

const palette = {
  // Canvas & surfaces (dark, Indigo-tinted)
  canvas: "#0E0E16",
  surface1: "#181826",
  surface2: "#222234",
  divider: "#2C2C42",

  // Brand
  indigo: "#4F46E5",
  indigoBright: "#6366F1",
  indigoDeep: "#3A33B8", // session-card gradient end
  indigoPressed: "#4338CA",
  lime: "#C2F94E",
  limePressed: "#A3D93B",

  // Text
  textPrimary: "#F3F3FB",
  textSecondary: "#9C9CB8",
  textTertiary: "#65657E",
  onLime: "#1A1A1A",
  onIndigoMuted: "rgba(255,255,255,0.72)",

  // Run-type / semantic (fixed)
  easy: "#34D399",
  tempo: "#FBBF24", // warning → countdown < 5 min
  intervals: "#FB7185", // error → countdown < 1 min
};

const theme = createTheme({
  colors: {
    canvas: palette.canvas,
    surface1: palette.surface1,
    surface2: palette.surface2,
    divider: palette.divider,

    indigo: palette.indigo,
    indigoBright: palette.indigoBright,
    indigoDeep: palette.indigoDeep,
    lime: palette.lime,
    limePressed: palette.limePressed,

    textPrimary: palette.textPrimary,
    textSecondary: palette.textSecondary,
    textTertiary: palette.textTertiary,
    onLime: palette.onLime,
    onIndigoMuted: palette.onIndigoMuted,

    easy: palette.easy,
    warn: palette.tempo,
    urgent: palette.intervals,
  },
  spacing: {
    none: 0,
    xs: 4,
    s: 8,
    sm: 10,
    m: 12,
    ml: 14,
    l: 16,
    xl: 18,
    xxl: 22,
    xxxl: 24,
    huge: 32,
  },
  borderRadii: {
    s: 8,
    m: 10,
    l: 14,
    xl: 18,
    session: 22,
    pill: 999,
  },
  breakpoints: {},
  textVariants: {
    defaults: {
      fontFamily: FONT.regular,
      color: "textPrimary",
      fontSize: 16,
    },
    title: {
      fontFamily: FONT.extrabold,
      color: "textPrimary",
      fontSize: 32,
      letterSpacing: -0.4,
      lineHeight: 37,
    },
    eyebrow: {
      fontFamily: FONT.bold,
      color: "lime",
      fontSize: 11,
      letterSpacing: 1.2,
    },
    sessionTitle: {
      fontFamily: FONT.extrabold,
      color: "textPrimary",
      fontSize: 21,
      letterSpacing: -0.3,
    },
    countdown: {
      fontFamily: FONT.extrabold,
      color: "textPrimary",
      fontSize: 72,
      letterSpacing: -1,
    },
    departsAt: {
      fontFamily: FONT.bold,
      color: "onIndigoMuted",
      fontSize: 16,
    },
    noService: {
      fontFamily: FONT.bold,
      color: "onIndigoMuted",
      fontSize: 18,
    },
    sectionHeader: {
      fontFamily: FONT.bold,
      color: "textSecondary",
      fontSize: 12,
      letterSpacing: 1.2,
    },
    pillTag: {
      fontFamily: FONT.extrabold,
      color: "onLime",
      fontSize: 10,
      letterSpacing: 0.4,
    },
    cellTime: {
      fontFamily: FONT.extrabold,
      color: "textPrimary",
      fontSize: 19,
      letterSpacing: -0.2,
    },
    cellMeta: {
      fontFamily: FONT.bold,
      color: "textTertiary",
      fontSize: 10,
      letterSpacing: 0.2,
    },
    toggle: {
      fontFamily: FONT.bold,
      color: "textSecondary",
      fontSize: 14,
    },
    toggleActive: {
      fontFamily: FONT.bold,
      color: "textPrimary",
      fontSize: 14,
    },
    footer: {
      fontFamily: FONT.regular,
      color: "textTertiary",
      fontSize: 11,
    },
  },
  cardVariants: {
    defaults: {},
    surface: {
      backgroundColor: "surface1",
      borderRadius: "l",
      borderWidth: 1,
      borderColor: "divider",
    },
  },
});

export type Theme = typeof theme;

export const Box = createBox<Theme>();
export const Text = createText<Theme>();
export const useTheme = () => useRestyleTheme<Theme>();

type CardProps = VariantProps<Theme, "cardVariants"> & ComponentProps<typeof Box>;
export const Card = createRestyleComponent<CardProps, Theme>(
  [createVariant({ themeKey: "cardVariants" })],
  Box
);

export const SORA_FONTS = FONT;

// The guided-session card gradient (Indigo → deep Indigo, ~150°).
export const SESSION_GRADIENT = [palette.indigo, palette.indigoDeep] as const;

export type Urgency = "normal" | "warn" | "urgent";

/** Countdown urgency for a remaining duration. urgent (< 1 min) drives the pulse. */
export function urgencyFor(msUntil: number): Urgency {
  if (msUntil < 60_000) return "urgent";
  if (msUntil < 300_000) return "warn";
  return "normal";
}

/** Text colour for a given urgency, used by the big countdown and the strip dots. */
export function urgencyColor(u: Urgency): string {
  if (u === "urgent") return palette.intervals; // coral / red
  if (u === "warn") return palette.tempo; // amber / orange
  return palette.textPrimary; // white at rest (on the indigo card)
}

/** Strip-dot colour: indigo bright at rest so cells read as upcoming structure. */
export function dotColor(u: Urgency): string {
  if (u === "urgent") return palette.intervals;
  if (u === "warn") return palette.tempo;
  return palette.indigoBright;
}

export default theme;
