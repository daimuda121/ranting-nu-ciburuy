export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M22 12s0-3.2-.41-4.72a2.8 2.8 0 0 0-1.96-1.98C17.98 5 12 5 12 5s-5.98 0-7.63.3a2.8 2.8 0 0 0-1.96 1.98C2 8.8 2 12 2 12s0 3.2.41 4.72a2.8 2.8 0 0 0 1.96 1.98C6.02 19 12 19 12 19s5.98 0 7.63-.3a2.8 2.8 0 0 0 1.96-1.98C22 15.2 22 12 22 12Zm-12 3V9l5 3-5 3Z" />
    </svg>
  );
}
