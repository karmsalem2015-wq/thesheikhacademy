import type { ContactInfo } from "./content";

export default function SocialLinks({ social, className }: { social: ContactInfo; className: string }) {
  return (
    <div className={className} role="group" aria-label="Follow The Sheikh Academy">
      <a
        href={social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        title="Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14.2 22v-9h3.1l.5-3.6h-3.6V7.1c0-1.1.3-1.8 1.8-1.8h2V2.1c-.4 0-1.6-.1-2.9-.1-3 0-5.1 1.9-5.1 5.2v2.2H7V13h3v9z" />
        </svg>
      </a>
      <a
        href={social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.3" />
          <circle cx="17.5" cy="6.7" r="1.15" stroke="none" fill="currentColor" />
        </svg>
      </a>
      <a
        href={social.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        title="YouTube"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M12 4.4c-2.3 0-7 .1-8.4.6C1.5 5.7 1 7.2 1 12s.5 6.3 2.6 7c1.4.5 6.1.6 8.4.6s7-.1 8.4-.6C22.5 18.3 23 16.8 23 12s-.5-6.3-2.6-7c-1.4-.5-6.1-.6-8.4-.6ZM10 8.6v6.8l6-3.4z"
          />
        </svg>
      </a>
    </div>
  );
}
