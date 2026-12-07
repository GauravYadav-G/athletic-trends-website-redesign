const artwork = {
  requirements: (
    <>
      <path d="M6 8h18v13H13l-7 5V8Z" fill="currentColor" fillOpacity=".12" />
      <path d="M27 11h3v14h-4l-4 4v-4h-5M10 12h10m-10 5h7" />
    </>
  ),
  layout: (
    <>
      <path d="M5 7h19v19H5z" fill="currentColor" fillOpacity=".10" />
      <path d="M5 16h8v10m0-14V7m4 5h7m-7 8h3" />
      <path d="M23 29 30 22l-3-3-7 7-1 4 4-1Z" fill="currentColor" fillOpacity=".2" />
    </>
  ),
  manufacturing: (
    <>
      <path d="M4 28V14l8 4v-6l8 4V9h6l2 19H4Z" fill="currentColor" fillOpacity=".12" />
      <path d="M9 23h2m4 0h2m4 0h2M20 6h6" />
    </>
  ),
  installation: (
    <>
      <path d="M4 7h16v17H4z" fill="currentColor" fillOpacity=".12" />
      <path d="M20 13h6l4 5v6h-3m-7 0h2m1-7h5M8 12h8m-8 4h5" />
      <circle cx="10" cy="25" r="3" fill="var(--color-brand-50)" />
      <circle cx="25" cy="25" r="3" fill="var(--color-brand-50)" />
    </>
  ),
  credential: (
    <>
      <path d="M10 20 8 30l8-4 8 4-2-10" fill="currentColor" fillOpacity=".12" />
      <path d="m16 3 3 2 4 .3 1.2 3.5L27 12l-2 3-1 4-4 .8-4 2.2-3.8-2.2L8 19l-1-4-2-3 2.8-3.2L9 5.3l4-.3 3-2Z" fill="var(--color-surface)" />
      <path d="m12 12 2.5 2.5L20 9" />
    </>
  ),
  exports: (
    <>
      <circle cx="16" cy="16" r="11" fill="currentColor" fillOpacity=".10" />
      <ellipse cx="16" cy="16" rx="4.5" ry="11" />
      <path d="M5 16h22M8 9.5c4 2.5 12 2.5 16 0m-16 13c4-2.5 12-2.5 16 0" />
      <circle cx="20.5" cy="16" r="1.7" fill="currentColor" stroke="none" />
    </>
  ),
};

export function ProjectIcon({ name, className }: { name: keyof typeof artwork; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {artwork[name]}
    </svg>
  );
}
