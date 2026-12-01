import { colorBackground } from "@/lib/colors";

/** A small circle filled with the item's colour. Shows nothing if the colour isn't recognised. */
export function ColorSwatch({ color, labelled = false }: { color?: string; /** Name the colour for screen readers when its name isn't shown beside the circle. */ labelled?: boolean }) {
  const background = colorBackground(color);
  if (!background) return null;
  // The grey border keeps white and cream visible.
  return <span role={labelled ? "img" : undefined} aria-label={labelled ? `Colour: ${color}` : undefined} aria-hidden={labelled ? undefined : true} title={color} className="inline-block size-4 shrink-0 rounded-full border border-gray-400" style={{ background }} />;
}
