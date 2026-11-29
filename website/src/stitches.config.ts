import { createStitches, createTheme } from "@stitches/react";

// Tints for interactive things.
// tint*  — elements that have a background at rest (rest → hover → tap)
// clear* — elements that are transparent at rest (hover → tap)
// Default theme color variables
export const { css, styled } = createStitches({
  theme: {
    colors: {
      foreground: "rgba(0,0,0,1)",
      background: "rgba(255,255,255,1)",
      pageBackground: "rgb(244,244,244)",
      tintRest: "rgba(0,0,0,0.04)",
      tintHover: "rgba(0,0,0,0.06)",
      tintActive: "rgba(0,0,0,0.08)",
      clearHover: "rgba(0,0,0,0.04)",
      clearActive: "rgba(0,0,0,0.06)",
      divider: "rgba(0,0,0,0.1)",
      panelBackground: "rgba(255,255,255,1)",
      // split line inside a button group: dark line on light buttons, light line on dark ones
      groupDivider: "rgba(0,0,0,0.1)",
      groupDividerSolid: "rgba(255,255,255,0.2)",
      panelRing: "rgba(0,0,0,0.1)",
      panelGlow: "rgba(0,0,0,0.05)",
      scrim: "rgba(0,0,0,0.5)",
      toggleCheckedBase: "rgba(0,0,0,1)",
      toggleCheckedStage: "rgba(255,255,255,0.2)",
      toggleCheckedSelect: "rgba(255,255,255,0.25)",
      highlight: "lavender"
    },
  },
  media: {
    // small is below 30em, medium is 30em–60em, desktop is above 60em
    medium: "(min-width: 30em)",
    desktop: "(min-width: 60em)",
  },
});

// Dark theme color variables
export const dark = createTheme({
  colors: {
    foreground: "rgba(255,255,255,0.9)",
    background: "rgba(0,0,0,1)",
    pageBackground: "rgba(0,0,0,1)",
    tintRest: "rgba(255,255,255,0.1)",
    tintHover: "rgba(255,255,255,0.12)",
    tintActive: "rgba(255,255,255,0.14)",
    clearHover: "rgba(255,255,255,0.1)",
    clearActive: "rgba(255,255,255,0.14)",
    divider: "rgba(255,255,255,0.14)",
    panelBackground: "rgb(26,26,26)", // 0.1 white over black, solid
    groupDivider: "rgba(255,255,255,0.1)",
    groupDividerSolid: "rgba(0,0,0,0.2)",
    panelRing: "rgba(255,255,255,0.1)",
    panelGlow: "transparent",
    scrim: "rgba(0,0,0,0.8)",
    toggleCheckedBase: "rgba(255,255,255,1)",
    toggleCheckedStage: "rgba(0,0,0,0.1)",
    toggleCheckedSelect: "rgba(0,0,0,0.2)",
    highlight: "mediumpurple"
  },
});

// Font: Alegreya is loaded from Google Fonts in public/index.html
export const fontFamily = "'Alegreya', Georgia, serif";

// Subtext sits at 0.6, goes full on hover, and back to 0.6 on tap
export const subtextOpacity = "0.6";
export const interactiveSubtext = {
  opacity: subtextOpacity,
  transition: "opacity 0.1s ease",
  "&:hover, &:focus-within": { opacity: "1" },
  "&:active": { opacity: subtextOpacity },
};

