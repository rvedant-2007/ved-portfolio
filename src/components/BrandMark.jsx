/**
 * Minimal, geometric brand mark for Ved — inspired by a clean folded bow / V-node.
 * Lightweight inline SVG, zero external assets.
 */
export default function BrandMark({ className = 'h-7 w-auto', accent = false }) {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 6.5L19.5 11.8V16.2L3 21.5L6.5 14L3 6.5Z"
        fill={accent ? 'var(--color-accent)' : 'currentColor'}
      />
      <rect
        x="21"
        y="4.5"
        width="6"
        height="19"
        rx="1.5"
        fill={accent ? 'var(--color-accent-text)' : 'var(--color-accent)'}
      />
      <path
        d="M45 6.5L28.5 11.8V16.2L45 21.5L41.5 14L45 6.5Z"
        fill={accent ? 'var(--color-accent)' : 'currentColor'}
      />
    </svg>
  );
}
