/** Courbes de niveau décoratives (motif du concept « Courbes de niveau »). Cachées aux lecteurs d'écran. */
export function ContourLines({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 600 600" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M300 40C440 30 560 120 560 280S440 570 290 560 30 450 40 290 160 50 300 40Z" />
      <path d="M300 90C410 80 510 150 510 280S420 520 295 512 82 430 90 292 190 98 300 90Z" />
      <path d="M300 140C380 132 460 185 458 278S395 468 298 462 135 410 142 295 220 146 300 140Z" />
      <path d="M300 190C350 184 408 222 406 278S370 416 300 412 190 372 194 296 250 194 300 190Z" />
      <path d="M300 240C326 236 356 256 354 282S338 360 302 362 246 336 248 294 276 242 300 240Z" />
    </svg>
  );
}
