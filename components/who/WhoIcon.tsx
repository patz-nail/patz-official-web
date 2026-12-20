import type { Who } from "./who";

// One pair of icons for the opening question and the menu switch.
// Lines take the text colour; the .wi-a part is the accent that moves on hover.
export default function WhoIcon({ who }: { who: Who }) {
  return (
    <svg className={`wi is-${who}`} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {who === "guest" ? (
        <>
          <circle cx="21" cy="17" r="8.5" />
          <path d="M5 41c1.2-8.6 7.6-13 16-13s14.8 4.4 16 13" />
          <path className="wi-a" d="M38 19.5c-4.4-2.6-6.5-5-6.5-7.7a3.5 3.5 0 0 1 6.5-1.8 3.5 3.5 0 0 1 6.5 1.8c0 2.7-2.1 5.1-6.5 7.7Z" />
        </>
      ) : (
        <>
          <path d="M8.5 23v18.5h31V23" />
          <path className="wi-a" d="M10.5 6.5h27L43 18a5 5 0 0 1-9.5 1.8 5.3 5.3 0 0 1-9.5 0 5.3 5.3 0 0 1-9.5 0A5 5 0 0 1 5 18Z" />
          <path d="M19 41.5V31h10v10.5" />
        </>
      )}
    </svg>
  );
}
