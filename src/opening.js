// Ends the opening name animation that starts in index.html.
// On the home page the name glides into its place in the hero; anywhere else it dissolves.
const LAND_MS = 1500; // the plum has fully dissolved by then (index.html)
const DISSOLVE_MS = 1600; // a little longer than the exit transitions in index.html

// The hero name, if the opening name can land on it right now
function findLandingSpot(letters) {
  const heroName = document.querySelector('.mm-hero-name h2');
  if (!heroName || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  if (heroName.textContent !== letters.map((letter) => letter.textContent).join('')) return null;
  const { top, bottom } = heroName.getBoundingClientRect();
  return top >= 0 && bottom <= window.innerHeight ? heroName : null;
}

function land(preloader, letters, heroName) {
  // Scroll with the page from here on, so the name stays on target
  preloader.style.position = 'absolute';
  preloader.style.top = `${window.scrollY}px`;
  preloader.style.height = `${window.innerHeight}px`;

  const name = letters[0].parentElement;
  const heroStyle = getComputedStyle(heroName);
  const scale = parseFloat(heroStyle.fontSize) / parseFloat(getComputedStyle(name).fontSize);
  const range = document.createRange();

  const flights = letters.map((letter, i) => {
    range.setStart(heroName.firstChild, i);
    range.setEnd(heroName.firstChild, i + 1);
    const to = range.getBoundingClientRect();
    const from = letter.getBoundingClientRect();
    const { transform, opacity } = getComputedStyle(letter);
    const x = to.left - (from.left - new DOMMatrix(transform).e);
    const y = to.top + to.height / 2 - (from.top + from.height / 2);
    return [letter, [
      { transform, opacity },
      { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 1 }
    ]];
  });

  heroName.style.opacity = '0';
  name.style.color = heroStyle.color;
  preloader.classList.add('mm-pl-land');
  const animations = flights.map(([letter, keyframes]) => letter.animate(keyframes, {
    duration: LAND_MS,
    easing: 'cubic-bezier(0.65, 0, 0.2, 1)',
    fill: 'forwards'
  }));
  animations[0].finished.then(() => {
    heroName.style.opacity = '';
    preloader.remove();
  });
}

export function endOpening(preloader) {
  const letters = Array.from(preloader.querySelectorAll('.mm-pl-name span'));
  const heroName = findLandingSpot(letters);
  if (heroName) {
    land(preloader, letters, heroName);
  } else {
    preloader.classList.add('mm-pl-dissolve');
    setTimeout(() => preloader.remove(), DISSOLVE_MS);
  }
  preloader.classList.add('mm-preloader-done');
  window.dispatchEvent(new Event('mm:preloader-done'));
}
