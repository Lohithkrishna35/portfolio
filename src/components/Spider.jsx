// Tiny abstract spider glyph used next to eyebrow labels.
export default function Spider({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="12" cy="13" rx="3.2" ry="4.2" />
      <circle cx="12" cy="7.6" r="2" />
      <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M9 11 L4 7 L2 9" /><path d="M9 13 L3 13 L1 15" /><path d="M9 15 L4 18 L3 21" />
        <path d="M15 11 L20 7 L22 9" /><path d="M15 13 L21 13 L23 15" /><path d="M15 15 L20 18 L21 21" />
      </g>
    </svg>
  )
}
