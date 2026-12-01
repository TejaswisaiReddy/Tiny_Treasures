// Item colours (not the app's own palette), matched by name.
const itemColors: Record<string, string> = {
  black: "#1c1b1f", white: "#ffffff", grey: "#9ca3af", gray: "#9ca3af", silver: "#c0c0c0",
  navy: "#1f2a52", blue: "#2563eb", turquoise: "#2dd4bf", teal: "#0f766e", green: "#3f9b3a",
  yellow: "#f6c21c", mustard: "#d69e1c", gold: "#d4af37", orange: "#f08a1d", red: "#d62828", burgundy: "#7b1e3a",
  pink: "#e65fa5", purple: "#7e3fa0", lilac: "#c8a2d8", brown: "#8b5a2b", beige: "#dcc9a6", cream: "#f5ecd5",
};
const multicolour = "conic-gradient(#d62828, #f6c21c, #3f9b3a, #2563eb, #7e3fa0, #d62828)";

/** CSS background for a colour name such as "Navy" or "Navy and red", or undefined if no colour is recognised. */
export function colorBackground(name?: string): string | undefined {
  const words: string[] = name?.toLowerCase().match(/[a-z]+/g) ?? [];
  if (words.some(word => ["multicolour", "multicolor", "multicoloured", "multicolored", "rainbow"].includes(word))) return multicolour;
  const found = [...new Set(words.filter(word => Object.hasOwn(itemColors, word)).map(word => itemColors[word]))];
  if (found.length < 2) return found[0];
  // Give each colour an equal slice, for example half navy and half red.
  return `conic-gradient(${found.map((color, index) => `${color} ${index * 100 / found.length}% ${(index + 1) * 100 / found.length}%`).join(", ")})`;
}
