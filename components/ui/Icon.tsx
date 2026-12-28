import type { SVGProps } from 'react';

export type IconName =
  | 'arrow_outward'
  | 'arrow_back'
  | 'arrow_forward'
  | 'arrow_upward'
  | 'chevron_right'
  | 'menu'
  | 'close'
  | 'mail'
  | 'call'
  | 'location_on'
  | 'work'
  | 'check'
  | 'check_circle'
  | 'verified'
  | 'school'
  | 'code'
  | 'layers'
  | 'movie_edit'
  | 'design_services'
  | 'terminal'
  | 'rocket_launch'
  | 'handshake'
  | 'hub'
  | 'psychology'
  | 'web'
  | 'dns'
  | 'stacks'
  | 'devices'
  | 'palette'
  | 'open_in_full'
  | 'play_arrow'
  | 'pause'
  | 'description';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className, ...props }: IconProps) {
  const commonProps: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    className,
    ...props,
  };

  switch (name) {
    case 'arrow_outward':
      return (
        <svg {...commonProps}>
          <path d="M7 17L17 7" />
          <path d="M8 7h9v9" />
        </svg>
      );
    case 'arrow_back':
      return (
        <svg {...commonProps}>
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
      );
    case 'arrow_forward':
      return (
        <svg {...commonProps}>
          <path d="M5 12h14" />
          <path d="M12 5l7 7-7 7" />
        </svg>
      );
    case 'arrow_upward':
      return (
        <svg {...commonProps}>
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      );
    case 'chevron_right':
      return (
        <svg {...commonProps}>
          <path d="M9 18l6-6-6-6" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...commonProps}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      );
    case 'close':
      return (
        <svg {...commonProps}>
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...commonProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case 'call':
      return (
        <svg {...commonProps}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'location_on':
      return (
        <svg {...commonProps}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'work':
      return (
        <svg {...commonProps}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path d="M2 13h20" />
        </svg>
      );
    case 'check':
      return (
        <svg {...commonProps}>
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
    case 'check_circle':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'verified':
      return (
        <svg {...commonProps}>
          <path d="M12 2l2.4 2.1 3.1-.3.8 3 2.7 1.6-1.1 2.9 1.1 2.9-2.7 1.6-.8 3-3.1-.3L12 22l-2.4-2.1-3.1.3-.8-3L3 15.6l1.1-2.9L3 9.8l2.7-1.6.8-3 3.1.3L12 2z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'school':
      return (
        <svg {...commonProps}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'code':
      return (
        <svg {...commonProps}>
          <path d="M16 18l6-6-6-6" />
          <path d="M8 6l-6 6 6 6" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...commonProps}>
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      );
    case 'movie_edit':
      return (
        <svg {...commonProps}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M2 9h20" />
          <path d="M7 4v5M12 4v5M17 4v5" />
          <path d="M10 13l5 2.5-5 2.5v-5z" />
        </svg>
      );
    case 'design_services':
      return (
        <svg {...commonProps}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 10l3 2.5L7 15" />
          <path d="M13 15h4" />
        </svg>
      );
    case 'rocket_launch':
      return (
        <svg {...commonProps}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case 'handshake':
      return (
        <svg {...commonProps}>
          <path d="M11 17l2 2a1 1 0 1 0 3-3" />
          <path d="M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-1.42-1.42l4.82-4.82a4 4 0 0 1 5.66 0L21 5.5" />
          <path d="M3 7.5L7.5 3 12 7.5" />
          <path d="M3 12.5l4.5 4.5" />
        </svg>
      );
    case 'hub':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="5" r="2" />
          <circle cx="19" cy="19" r="2" />
          <circle cx="5" cy="19" r="2" />
          <path d="M14.1 9.9L17.5 6.5M9.9 9.9L6.5 6.5M14.1 14.1l3.4 3.4M9.9 14.1l-3.4 3.4" />
        </svg>
      );
    case 'psychology':
      return (
        <svg {...commonProps}>
          <path d="M12 4a6 6 0 0 0-6 6c0 2.2 1.2 4.1 3 5.2V18h6v-2.8c1.8-1.1 3-3 3-5.2a6 6 0 0 0-6-6z" />
          <path d="M9.5 21h5" />
          <path d="M12 8v4" />
          <path d="M10 10h4" />
        </svg>
      );
    case 'web':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 20V9" />
        </svg>
      );
    case 'dns':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
          <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'stacks':
      return (
        <svg {...commonProps}>
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 16l9 5 9-5" />
        </svg>
      );
    case 'devices':
      return (
        <svg {...commonProps}>
          <rect x="2" y="4" width="14" height="11" rx="2" />
          <path d="M6 19h6" />
          <path d="M9 15v4" />
          <rect x="16" y="9" width="6" height="11" rx="1.5" />
        </svg>
      );
    case 'palette':
      return (
        <svg {...commonProps}>
          <path d="M12 2a10 10 0 0 0-1 19.95 2 2 0 0 0 2-2v-.5a2 2 0 0 1 2-2h1.5a4.5 4.5 0 0 0 0-9A10 10 0 0 0 12 2z" />
          <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="11.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="16" cy="9.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'open_in_full':
      return (
        <svg {...commonProps}>
          <path d="M15 3h6v6" />
          <path d="M9 21H3v-6" />
          <path d="M21 3l-7 7" />
          <path d="M3 21l7-7" />
        </svg>
      );
    case 'play_arrow':
      return (
        <svg {...commonProps} fill="currentColor" stroke="none">
          <path d="M8 5v14l11-7z" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...commonProps} fill="currentColor" stroke="none">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      );
    case 'description':
      return (
        <svg {...commonProps}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M16 13H8M16 17H8M10 9H8" />
        </svg>
      );
  }
}
