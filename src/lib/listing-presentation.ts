export const conditionDescriptions: Record<string, string> = {
  "New with tags": "Unworn, with the original tags attached.",
  Excellent: "Almost like new, with no visible stains, holes, or fading.",
  "Very good": "Light signs of wear; clean, with no damage.",
  Good: "Some visible wear, but fully usable. Describe any marks or fading.",
  "Like new": "Previously owned, with very little visible wear.",
  Used: "Previously worn. Describe the wear and photograph any flaws.",
  "Worn but loved": "Noticeable wear, but still usable. Describe the flaws clearly.",
};

export function normalizeCondition(condition: string) {
  if (!condition) return "";
  // Labels used by drafts saved in earlier versions.
  if (condition === "Fair") return "Worn but loved";
  if (condition === "Slightly Used") return "Used";
  if (condition.toLowerCase() === "very good") return "Very good";
  if (condition.toLowerCase() === "like new") return "Like new";
  if (condition.toLowerCase() === "new with tags") return "New with tags";
  if (condition.toLowerCase() === "excellent") return "Excellent";
  if (condition.toLowerCase() === "good") return "Good";
  return condition;
}

export function displayBrand(brand?: string) {
  const value = brand?.trim().replace(/\s+/g, " ");
  if (!value) return "Brand not specified";
  if (/^h\s*&\s*m$/i.test(value)) return "H&M";
  return value;
}

export function conditionTone(condition: string) {
  if (!condition) return "bg-gray-100 text-gray-600";
  const label = normalizeCondition(condition);
  if (label === "New with tags") return "bg-brand-100 text-brand";
  if (label === "Used") return "bg-[#FCE00F]/35 text-ink";
  if (label === "Worn but loved") return "bg-[#EE7C11]/20 text-ink";
  return "bg-[#54DC2F]/20 text-ink";
}
