// Ends the opening that plays in index.html: the whole loader fades softly into the page.
// (The name no longer flies into the hero; the hero plays its own entrance underneath.)
const FADE_MS = 1000; // matches the #mm-preloader opacity transition in index.html at full speed

export function endOpening(preloader) {
  const timeScale = parseFloat(preloader.style.getPropertyValue('--t')) || 1;
  preloader.classList.add('mm-preloader-done');
  window.dispatchEvent(new Event('mm:preloader-done'));
  setTimeout(() => preloader.remove(), FADE_MS * timeScale + 100);
}
