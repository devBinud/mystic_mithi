/**
 * Ornamental swash wordmark for "Madhushree Das" used in the Home hero.
 */
export function HeroAuthorWordmark() {
  return (
    <h1 className="mm-hero-wordmark" aria-label="Madhushree Das">
      {/* Bespoke swash initial M */}
      <span className="mm-swash-glyph mm-swash-m" aria-hidden="true">
        <svg viewBox="0 0 144 122" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Top-left spiral curl */}
          <path
            d="M46 13 C33 6, 16 9, 12 22 C9 31, 17 40, 27 37 C33 35, 34 29, 30 25 C27 22, 22 24, 23 28 C20 26, 20 21, 22 18 C25 13, 35 12, 43 18 Z"
            fill="currentColor"
          />
          <circle cx="26.5" cy="28" r="5.6" fill="currentColor" />

          {/* Main M body: thick left stem descending into bottom-left curl, center V to baseline, thick right stem */}
          <path
            d="M41 13 C47 13, 52 15, 55 22 L76 81 L101 19 C104 14, 108 13, 114 13 L129 13 L129 17 C122 18, 120 21, 121 29 L127 89 C128 96, 131 99, 138 100 L138 104 L103 104 L103 100 C110 99, 112 96, 111 89 L105 32 L77 98 L72 98 L47 32 L38 87 C36 100, 27 111, 15 111 C5 111, 1 102, 3 93 C5 86, 12 83, 18 86 C22 88, 22 94, 18 97 C15 99, 11 97, 11 94 C9 98, 11 104, 16 104 C23 104, 28 95, 30 83 L38 24 C39 18, 38 16, 35 14 Z"
            fill="currentColor"
          />
          <circle cx="15.5" cy="91.5" r="6" fill="currentColor" />
        </svg>
      </span>

      <span className="mm-wordmark-text" aria-hidden="true">adhush</span>

      {/* R with extended sweeping underline tail flowing under "ee" */}
      <span className="mm-wordmark-r" aria-hidden="true">
        r
        <svg className="mm-r-tail" viewBox="0 0 184 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M3 5 C24 25, 64 34, 112 34 C146 34, 168 27, 180 17 C167 24, 143 28, 111 27 C67 26, 32 16, 12 2 Z"
            fill="currentColor"
          />
        </svg>
      </span>

      <span className="mm-wordmark-text mm-wordmark-ee" aria-hidden="true">ee</span>
      <span className="mm-wordmark-space" aria-hidden="true">&nbsp;</span>

      {/* Bespoke swash initial D */}
      <span className="mm-swash-glyph mm-swash-d" aria-hidden="true">
        <svg viewBox="0 0 116 116" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Top-left spiral curl */}
          <path
            d="M42 15 C28 8, 13 12, 9 23 C6 31, 13 40, 22 38 C28 36, 29 30, 25 27 C22 25, 18 27, 19 30 C16 28, 16 23, 19 19 C23 14, 32 14, 41 20 Z"
            fill="currentColor"
          />
          <circle cx="22.5" cy="30" r="5" fill="currentColor" />

          {/* Main D stem + bowl */}
          <path
            d="M36 14 L67 14 C94 14, 111 32, 111 58 C111 85, 93 102, 65 102 L26 102 L26 98 C33 97, 36 94, 36 87 L36 25 C36 20, 35 17, 32 15 Z M51 20 L51 95 L64 95 C85 95, 95 81, 95 58 C95 34, 84 20, 64 20 Z"
            fill="currentColor"
          />
        </svg>
      </span>

      <span className="mm-wordmark-text" aria-hidden="true">a</span>

      {/* Bespoke swash final S (spiral drops cleanly beneath S without touching A) */}
      <span className="mm-swash-glyph mm-swash-s" aria-hidden="true">
        <svg viewBox="0 0 96 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M68 20 L70 37 L66 37 C63 27, 55 22, 44 22 C32 22, 25 28, 25 36 C25 45, 34 49, 50 55 C68 62, 78 70, 78 86 C78 103, 66 117, 47 117 C33 117, 25 108, 27 97 C28 90, 36 87, 42 90 C46 92, 46 98, 42 100 C39 102, 36 100, 36 97 C33 101, 35 108, 43 110 C55 112, 64 102, 64 87 C64 76, 55 70, 38 63 C21 56, 12 48, 12 36 C12 23, 24 15, 44 15 C53 15, 62 17, 68 20 Z"
            fill="currentColor"
          />
          <circle cx="39.5" cy="95.5" r="5.3" fill="currentColor" />
          {/* Left lower serif accent of S */}
          <path
            d="M15 80 L19 80 C21 89, 27 94, 35 96 L33 100 C22 99, 15 92, 15 80 Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </h1>
  );
}
