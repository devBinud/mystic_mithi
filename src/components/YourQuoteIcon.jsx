import yourquoteLogo from '../assets/social/yourquote.png';

// YourQuote (yourquote.in) has no react-icons glyph, so this shows the brand's own app icon
// (yourquote.in/icon512.png): an orange circle with a white quote bubble. Takes the same `size`
// prop as the react-icons it sits beside; in round slots CSS stretches it to fill the circle.
export default function YourQuoteIcon({ size = 16, className = '' }) {
  return (
    <img
      src={yourquoteLogo}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`yq-logo ${className}`.trim()}
      loading="lazy"
      decoding="async"
    />
  );
}
