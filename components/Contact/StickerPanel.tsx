import { portfolio } from "@/data/portfolio";

const stickers = [
  {
    href: `mailto:${portfolio.contact.email}`,
    label: "Email",
    cursor: "Say hi",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#ff7a45" strokeWidth="1.6" />
        <path d="M4 6.5L12 12.5L20 6.5" stroke="#ff7a45" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: portfolio.social.linkedin,
    label: "LinkedIn",
    cursor: "Connect",
    external: true,
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#5fd9df" strokeWidth="1.6" />
        <circle cx="8" cy="8.5" r="1.3" fill="#5fd9df" />
        <path d="M8 11.5V17" stroke="#5fd9df" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M12 17V13.6C12 12.2 13 11.4 14.2 11.4C15.4 11.4 16 12.2 16 13.6V17"
          stroke="#5fd9df"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    href: portfolio.social.github,
    label: "GitHub",
    cursor: "Browse code",
    external: true,
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#f3efe6" strokeWidth="1.6" />
        <path
          d="M9 16C7 16.6 6 15.8 5.5 14.6M14 17V15.1C14 14.4 13.8 14 13.5 13.7C15.3 13.5 17 12.8 17 10.1C17 9.3 16.7 8.7 16.2 8.2C16.3 7.8 16.4 7.1 16 6.2C16 6.2 15.3 6 14 6.9C12.9 6.6 11.7 6.6 10.6 6.9C9.3 6 8.6 6.2 8.6 6.2C8.2 7.1 8.3 7.8 8.4 8.2C7.9 8.7 7.6 9.3 7.6 10.1C7.6 12.7 9.3 13.5 11.1 13.7C10.9 13.9 10.6 14.3 10.6 14.9V17"
          stroke="#f3efe6"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: portfolio.social.leetcode,
    label: "LeetCode",
    cursor: "See stats",
    external: true,
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M13.5 4L7 10.5C6.4 11.1 6.4 12 7 12.6L13.5 19"
          stroke="#ff7a45"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.5 13.5H17" stroke="#ff7a45" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: `tel:${portfolio.contact.phoneHref}`,
    label: "Phone",
    cursor: "Call",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 4H9L10.5 8L8.5 9.5C9.3 11.4 10.6 12.7 12.5 13.5L14 11.5L18 13V16C18 17.1 17.1 18 16 18C10.5 18 6 13.5 6 8V4Z"
          stroke="#5fd9df"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function StickerPanel() {
  return (
    <div className="max-w-[560px] mx-auto mt-6 p-10 border border-line rounded-[10px] bg-charcoal text-center">
      <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted mb-7">
        Thanks &mdash; here&apos;s where else to find me
      </div>
      <div className="sticker-grid">
        {stickers.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.external ? "_blank" : undefined}
            rel={s.external ? "noopener noreferrer" : undefined}
            data-cursor={s.cursor}
            className="sticker"
          >
            <span className="chip">{s.icon}</span>
            <span className="label">{s.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
