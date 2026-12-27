// Switched off: nothing imports this file while the theme lines in app/layout.tsx are commented out.
/** Colour themes, the main one first. Their colours are in app/globals.css under [data-theme]. */
export const THEME_KEY = "vcmv-theme";
export const DEFAULT_THEME = "aqua";

export const themes = [
  { id: "aqua", name: "Graphite + aqua", note: "Current colours", swatch: ["#1A1E25", "#88CBC8", "#EFAF99"] },
  { id: "green", name: "Forest green", note: "Fresh and natural", swatch: ["#0E3B2E", "#5FB88A", "#D6B27A"] },
  { id: "navy", name: "Navy + soft coral", note: "Calm and strong", swatch: ["#14213D", "#EE8C82", "#EDB9AE"] },
  { id: "plum", name: "Plum + lilac", note: "Creative, with soft butter", swatch: ["#35163F", "#C4A8E2", "#E8D6A0"] },
  { id: "cherry", name: "Cherry + ice blue", note: "Rich and fashionable", swatch: ["#4E1424", "#ACCBE0", "#EBB9C2"] },
  { id: "indigo", name: "Midnight + champagne", note: "Quiet luxury", swatch: ["#211D42", "#D8BD8C", "#E4E1EF"] },
  { id: "espresso", name: "Espresso + apricot", note: "Warm and welcoming", swatch: ["#2E1D18", "#E6AC85", "#E3C59B"] },
  { id: "teal", name: "Deep teal + rose", note: "Fresh and elegant", swatch: ["#0E3640", "#E5A99C", "#E4C79C"] },
];

/** Runs before the first paint, so a saved theme (or a ?theme=navy link) never flashes the main colours. */
export const themeScript = `try{var t=new URLSearchParams(location.search).get("theme"),k="${THEME_KEY}",a=${JSON.stringify(
  themes.map((t) => t.id)
)};if(a.indexOf(t)>-1)localStorage.setItem(k,t);else t=localStorage.getItem(k);if(a.indexOf(t)>0)document.documentElement.dataset.theme=t}catch(e){}`;
