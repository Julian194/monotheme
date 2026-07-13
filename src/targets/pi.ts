import { defineTarget } from "../target-kit.ts";
// VSCode theme -> pi coding agent TUI theme.
import type { VscodeTheme } from "../load.ts";
import { mix, pick } from "../load.ts";
import { project } from "../project.ts";

export const PI_THEME_NAME = "monotheme";

export function toPi(theme: VscodeTheme): string {
  const p = project(theme);
  const c = theme.colors;
  const a = p.ansi;
  const panel = p.bgPanel || mix(p.bg, p.fg, 0.06);
  const panel2 = pick(c, ["editor.selectionBackground", "list.activeSelectionBackground"]) ?? mix(p.bg, p.accent, 0.18);

  return JSON.stringify({
    $schema: "https://raw.githubusercontent.com/earendil-works/pi/main/packages/coding-agent/src/modes/interactive/theme/theme-schema.json",
    name: PI_THEME_NAME,
    vars: {
      bg: p.bg,
      panel,
      panel2,
      fg: p.fg,
      muted: p.fgMuted,
      dim: mix(p.bg, p.fg, 0.35),
      accent: p.accent,
      border: p.border,
      borderActive: p.borderActive,
      success: p.success,
      error: p.error,
      warning: p.warning,
    },
    colors: {
      accent: "accent",
      border: "border",
      borderAccent: "borderActive",
      borderMuted: "muted",
      success: "success",
      error: "error",
      warning: "warning",
      muted: "muted",
      dim: "dim",
      text: "fg",
      thinkingText: "muted",

      selectedBg: "panel2",
      userMessageBg: "panel",
      userMessageText: "fg",
      customMessageBg: "panel",
      customMessageText: "fg",
      customMessageLabel: "accent",
      toolPendingBg: "panel",
      toolSuccessBg: mix(p.bg, p.success, 0.14),
      toolErrorBg: mix(p.bg, p.error, 0.14),
      toolTitle: "accent",
      toolOutput: "fg",

      mdHeading: a[3],
      mdLink: "accent",
      mdLinkUrl: "muted",
      mdCode: a[6],
      mdCodeBlock: "fg",
      mdCodeBlockBorder: "border",
      mdQuote: "muted",
      mdQuoteBorder: "border",
      mdHr: "border",
      mdListBullet: a[6],

      toolDiffAdded: "success",
      toolDiffRemoved: "error",
      toolDiffContext: "muted",

      syntaxComment: "muted",
      syntaxKeyword: a[5],
      syntaxFunction: a[4],
      syntaxVariable: a[3],
      syntaxString: a[2],
      syntaxNumber: a[13],
      syntaxType: a[6],
      syntaxOperator: "accent",
      syntaxPunctuation: "muted",

      thinkingOff: "muted",
      thinkingMinimal: "accent",
      thinkingLow: a[4],
      thinkingMedium: a[6],
      thinkingHigh: a[5],
      thinkingXhigh: "error",
      bashMode: "warning",
    },
  }, null, 2) + "\n";
}

export default defineTarget({
  name: "pi",
  detect: (c) => c.has(c.home(".pi", "agent", "settings.json")),
  build: (c) => {
    c.write(c.home(".pi", "agent", "themes", `${PI_THEME_NAME}.json`), toPi(c.theme));
    c.setJson(c.home(".pi", "agent", "settings.json"), "theme", PI_THEME_NAME);
    return `themes/${PI_THEME_NAME}.json (restart pi to apply)`;
  },
});
