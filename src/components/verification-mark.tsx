// Decorative: every use sits near visible "Verified" text.
export function VerificationMark({ size = 22 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#0FD0FC]" style={{ width: size, height: size }}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[72%]" fill="none">
        <path d="m6.5 12.5 3.5 3.5 7.5-8" stroke="#17171A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

// The scalloped badge shown beside a person's name or photo. Its check is cut out, so it shows the background.
export function VerifiedSeal() {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 21" width={22} height={21} className="shrink-0" fill="#0FD0FC">
      <path d="M7.6 21L5.7 17.8L2.1 17L2.45 13.3L0 10.5L2.45 7.7L2.1 4L5.7 3.2L7.6 0L11 1.45L14.4 0L16.3 3.2L19.9 4L19.55 7.7L22 10.5L19.55 13.3L19.9 17L16.3 17.8L14.4 21L11 19.55L7.6 21ZM9.95 14.05L15.6 8.4L14.2 6.95L9.95 11.2L7.8 9.1L6.4 10.5L9.95 14.05Z" />
    </svg>
  );
}

export function VerifiedParentBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand bg-white px-3 py-1 text-xs font-medium text-brand">
      <VerificationMark size={16} />
      Verified Parent
    </span>
  );
}
