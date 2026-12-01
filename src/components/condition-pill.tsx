import { conditionTone, normalizeCondition } from "@/lib/listing-presentation";

// The icon uses the full colour; the label behind it uses a light tint of the same colour.
const iconColors: Record<string, string> = { "New with tags": "#941696", Used: "#FCE00F", "Worn but loved": "#EE7C11" };

/** One condition label for the whole app: the same shape and tick, with purple, green, yellow or orange showing the condition. */
export function ConditionPill({ condition }: { condition: string }) {
  const label = normalizeCondition(condition);
  return (
    <span className={`inline-flex h-6 max-w-full items-center gap-1 rounded-full px-1.5 font-sans text-[11px] font-medium leading-4 whitespace-nowrap ${conditionTone(condition)}`}>
      {label && <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3 shrink-0" fill="none"><circle cx="8" cy="8" r="7" fill={iconColors[label] ?? "#54DC2F"} /><path d="m4.8 8.1 2 2 4.4-4.4" stroke={label === "New with tags" ? "white" : "#1C1B1F"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      <span className="one-line">{label || "Choose condition"}</span>
    </span>
  );
}
