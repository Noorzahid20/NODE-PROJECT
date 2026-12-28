import type { SkillTile } from '@/data/skills';

export function JmMonogramLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10.5"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <path
        d="M8.2 7.5v6.8a2.3 2.3 0 0 1-3.5 1.95"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.7 16.5V7.8l3.55 4.9 3.55-4.9v8.7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarburstIcon({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SkillBrandIcon({ id }: { id: SkillTile['id'] }) {
  switch (id) {
    case 'mongodb':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16.2 3.5c-.3-.4-.4-.4-.7 0-.9 1.3-5.8 6.8-5.8 13.4 0 5.3 3.7 8.8 5.6 10.1l.4 2.5h.9l.4-2.5c1.9-1.3 5.6-4.8 5.6-10.1 0-6.6-4.9-12.1-6.4-13.4z"
            fill="#47A248"
          />
          <path
            d="M16 4v23.2c1.9-1.3 5.6-4.8 5.6-10.1 0-6.4-4.7-11.8-5.6-13.1z"
            fill="#59B85A"
          />
        </svg>
      );
    case 'expressjs':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" stroke="#E4E4E7" strokeWidth="1.8" />
          <path
            d="M8.5 20.5v-9h5.8v1.7h-3.8v1.9h3.4v1.7h-3.4v2h3.9v1.7H8.5zm7.6 0l2.7-4.5-2.6-4.5h2.2l1.6 3 1.6-3h2.2l-2.6 4.5 2.7 4.5h-2.2l-1.7-3.1-1.7 3.1h-2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'react':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.5" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.7" />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.7"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 2.5l11.7 6.8v13.4L16 29.5 4.3 22.7V9.3L16 2.5z"
            fill="#5FA04E"
          />
          <path
            d="M16 7.5l7.2 4.2v8.6L16 24.5l-7.2-4.2v-8.6L16 7.5z"
            fill="#131313"
            opacity="0.22"
          />
          <path
            d="M13 19.8c0 1 .7 1.7 1.8 1.7 1.2 0 1.9-.7 1.9-1.9v-6.4h2v6.5c0 2.3-1.4 3.6-3.9 3.6-2 0-3.5-1.1-3.6-2.9l1.8-.6z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg width="32" height="44" viewBox="0 0 24 36" fill="none" aria-hidden="true">
          <path d="M6 36c3.3 0 6-2.7 6-6v-6H6c-3.3 0-6 2.7-6 6s2.7 6 6 6z" fill="#0ACF83" />
          <path d="M0 18c0-3.3 2.7-6 6-6h6v12H6c-3.3 0-6-2.7-6-6z" fill="#A259FF" />
          <path d="M0 6c0-3.3 2.7-6 6-6h6v12H6C2.7 12 0 9.3 0 6z" fill="#F24E1E" />
          <path d="M12 0h6c3.3 0 6 2.7 6 6s-2.7 6-6 6h-6V0z" fill="#FF7262" />
          <path
            d="M24 18c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6 6 2.7 6 6z"
            fill="#1ABCFE"
          />
        </svg>
      );
    case 'canva':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#00C4CC" />
          <path
            d="M20.3 19.6c-.9 1.4-2.4 2.2-4.2 2.2-2.9 0-5-2.2-5-5.6 0-3.5 2.2-5.9 5.2-5.9 2.1 0 3.6 1 4.2 2.7l-2.1.8c-.4-.9-1.1-1.5-2.1-1.5-1.7 0-2.8 1.4-2.8 3.8 0 2.3 1.1 3.7 2.8 3.7 1.1 0 1.9-.6 2.4-1.5l1.6 1.3z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'premiere':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#0C0C24" stroke="#9999FF" strokeWidth="2" />
          <path
            d="M9.5 21.5V10.5h4.1c2.4 0 3.9 1.3 3.9 3.5s-1.5 3.6-3.9 3.6h-1.8v3.9H9.5zm2.3-6h1.6c1.1 0 1.8-.6 1.8-1.5s-.7-1.4-1.8-1.4h-1.6v2.9zM19.2 21.5v-8.1h2.1v1.3c.5-.9 1.3-1.5 2.4-1.5h.4v2.3h-.6c-1.2 0-2 .7-2 2.2v3.8h-2.3z"
            fill="#9999FF"
          />
        </svg>
      );
    case 'aftereffects':
      return (
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#0C0C24" stroke="#9999FF" strokeWidth="2" />
          <path
            d="M12.2 18.8l-.8 2.7H9l3.5-11h2.7l3.5 11h-2.5l-.8-2.7h-3.2zm2.6-1.9l-1-3.3-1 3.3h2zm4.4.8c.1 1.3 1 2 2.3 2 .9 0 1.5-.3 2-.7l.9 1.5c-.8.7-1.8 1-3.1 1-2.5 0-4.2-1.7-4.2-4.3 0-2.5 1.7-4.3 4-4.3 2.4 0 3.8 1.7 3.8 4.1v.7h-5.7zm3.8-1.5c-.1-1-.7-1.7-1.8-1.7s-1.8.7-2 1.7h3.8z"
            fill="#9999FF"
          />
        </svg>
      );
  }
}

export function SocialBrandIcon({ id }: { id: 'linkedin' | 'github' | 'discord' }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'github':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      );
    case 'discord':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
  }
}
