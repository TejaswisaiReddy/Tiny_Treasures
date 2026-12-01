"use client";

import Link from "next/link";

type NavigationProps = {
  active: "Home" | "Search" | "Sell" | "Chat" | "Profile" | null;
  fixed?: boolean;
  onHome?: () => void;
  onSearch?: () => void;
  onUnavailable: (label: string) => void;
};

export function BottomNavigation({ active, fixed = true, onHome, onSearch, onUnavailable }: NavigationProps) {
  const tabs = [
    { label: "Home" as const, href: "/", action: onHome },
    { label: "Search" as const, href: "/?search=1", action: onSearch },
    { label: "Sell" as const, href: "/sell" },
    { label: "Chat" as const, href: "/chat" },
    { label: "Profile" as const, href: "/profile" },
  ];

  return (
    <nav aria-label="Main navigation" className={`navigation flex min-h-[72px] w-full max-w-[430px] items-center justify-around border-t border-gray-100 bg-white px-3 pb-[env(safe-area-inset-bottom)] ${fixed ? "fixed bottom-0 left-1/2 z-20 -translate-x-1/2" : "shrink-0"}`}>
      {tabs.map(tab => {
        const isActive = tab.label === active;
        const className = `flex min-h-[72px] min-w-12 flex-col items-center justify-center gap-1 text-[10px] font-medium ${isActive ? "text-brand" : "text-[#6B7280]"}`;
        const icon = tab.label === "Home"
          ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><path d="m3 11 9-7 9 7v10h-6v-6H9v6H3Z" fill={isActive ? "#941696" : "none"} stroke={isActive ? "#941696" : "#6B7280"} strokeWidth="1.8" strokeLinejoin="round" /></svg>
          : tab.label === "Search"
            ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke={isActive ? "#941696" : "#6B7280"} strokeWidth={isActive ? 2.8 : 1.8} /><path d="m15.5 15.5 5 5" stroke={isActive ? "#941696" : "#6B7280"} strokeWidth={isActive ? 2.8 : 1.8} strokeLinecap="round" /></svg>
            : tab.label === "Sell"
              ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r="9" fill={isActive ? "#941696" : "none"} stroke={isActive ? "#941696" : "#6B7280"} strokeWidth="1.8" /><path d="M12 7.5v9M7.5 12h9" stroke={isActive ? "white" : "#6B7280"} strokeWidth="1.8" strokeLinecap="round" /></svg>
              : tab.label === "Chat"
                ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><path d="M4 4h16v12H9l-5 4Z" fill={isActive ? "#941696" : "none"} stroke={isActive ? "#941696" : "#6B7280"} strokeWidth="1.8" strokeLinejoin="round" /></svg>
                : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="8" r="4" fill={isActive ? "#941696" : "none"} stroke={isActive ? "#941696" : "#6B7280"} strokeWidth="1.8" /><path d="M4.5 21c.7-4.2 3.2-6.5 7.5-6.5s6.8 2.3 7.5 6.5" fill={isActive ? "#941696" : "none"} stroke={isActive ? "#941696" : "#6B7280"} strokeWidth="1.8" strokeLinecap="round" /></svg>;
        const content = <>{icon}<span>{tab.label}</span></>;
        return tab.href && !tab.action
          ? <Link key={tab.label} href={tab.href} aria-current={tab.label === active ? "page" : undefined} className={className}>{content}</Link>
          : <button key={tab.label} type="button" aria-current={tab.label === active ? "page" : undefined} onClick={tab.action ?? (() => onUnavailable(tab.label))} className={className}>{content}</button>;
      })}
    </nav>
  );
}
