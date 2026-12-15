export const THEMES = [
  { id: "crimson", label: "Crimson & Charcoal", swatch: "#E11D48" },
  { id: "oxblood", label: "Oxblood", swatch: "#A8352E" },
  { id: "scarlet", label: "Electric Scarlet", swatch: "#FF2A2A" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME: ThemeId = "crimson";
export const THEME_STORAGE_KEY = "rvldrh-theme";

/** Runs before paint so the saved theme never flashes. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="crimson"||t==="oxblood"||t==="scarlet"){document.documentElement.dataset.theme=t}}catch(e){}})();`;
