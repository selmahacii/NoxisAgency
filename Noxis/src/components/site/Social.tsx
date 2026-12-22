import { Instagram, Linkedin } from "lucide-react";
import { SOCIAL } from "@/lib/contact";

function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const items = [
  { name: "Instagram", href: SOCIAL.instagram, Icon: Instagram },
  { name: "TikTok", href: SOCIAL.tiktok, Icon: TikTok },
  { name: "LinkedIn", href: SOCIAL.linkedin, Icon: Linkedin },
];

export function Social({ labels = false }: { labels?: boolean }) {
  return (
    <ul className={labels ? "flex flex-wrap gap-3" : "flex gap-1"}>
      {items.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={labels ? undefined : `Noxis Studio ${name}`}
            className={`flex h-11 items-center justify-center gap-2 rounded-full ${labels ? "border border-current px-5" : "w-11 hover:opacity-60"}`}
          >
            <Icon className="size-5" />
            {labels && name}
          </a>
        </li>
      ))}
    </ul>
  );
}
