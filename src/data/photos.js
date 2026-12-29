import newGalleryAddition from '../assets/newgalleryaddition.jpg';
import newGal1 from '../assets/newgalleryimage/1.jpg';
import newGal2 from '../assets/newgalleryimage/2.jpg';
import newGal3 from '../assets/newgalleryimage/3.png';
import newGal4 from '../assets/newgalleryimage/4.png';
import newGal5 from '../assets/newgalleryimage/5.jpg';
import newGal6 from '../assets/newgalleryimage/6.jpg';
import newGal7 from '../assets/newgalleryimage/7.jpg';
import newGal8 from '../assets/newgalleryimage/8.jpg';
import newGalG1 from '../assets/newgalleryimage/g1.jpg';
import newGalG2 from '../assets/newgalleryimage/g2.jpg';
import newGalG3 from '../assets/newgalleryimage/g3.jpg';

// Photography of the author and her books. Files live in src/assets/photos/:
// "<name>-sm.webp" (720px) is used in grids, "<name>.webp" (1600px) opens full size.
// Covers have only the one size.
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' });
const file = (name) => files[`../assets/photos/${name}.webp`];

// Pixel size of each grid image, so layouts can reserve space before the image loads.
// Regenerate if a photo is replaced.
const SIZES = {
  'books-together-piano': [542, 720],
  'caravan-allium': [542, 720],
  'caravan-autumn': [540, 720],
  'caravan-forget-me-nots': [542, 720],
  'caravan-piano': [542, 720],
  'caravan-rose': [460, 720],
  'caravan-tulips': [542, 720],
  'caravan-wrap': [720, 522],
  'page-afterlife': [720, 611],
  'page-february-love': [542, 720],
  'page-find-me-a-name': [720, 697],
  'page-last-kiss': [542, 720],
  'page-light-in-darkness': [542, 720],
  'page-lost': [542, 720],
  'page-out-of-many': [542, 720],
  'page-perennial-flowers': [542, 720],
  'poet-black-jacket': [720, 629],
  'poet-brick-arch': [540, 720],
  'poet-golden-frame': [535, 720],
  'poet-portrait-flower': [540, 720],
  'poet-portrait-garden': [540, 720],
  'poet-red-wall-open-book': [545, 720],
  'poet-striped-wall': [540, 720],
  'poet-terrace-garden': [540, 720],
  'poet-terrace-with-book': [715, 720],
  'poet-vines-full': [584, 720],
  'poet-vines-with-book': [540, 720],
  'starfish-lake': [720, 720],
  'starfish-piano-keys': [720, 542],
  'starfish-piano': [542, 720],
  'starfish-railing': [720, 720],
  'starfish-rose': [405, 720],
  'starfish-tulips': [542, 720],
  'starfish-wrap': [720, 519],
  'starfish-autumn': [554, 720],
  'starfish-yellow-tulips': [540, 720]
};

// One photo entry: { id, src (full size), thumb (grid size), width, height, alt, caption, position? }
// `position` is the CSS object-position for photos cropped into square/portrait tiles.
const photo = (id, alt, caption, position) => ({
  id,
  src: file(id),
  thumb: file(`${id}-sm`) || file(id),
  width: SIZES[id]?.[0] || 3,
  height: SIZES[id]?.[1] || 4,
  alt,
  caption,
  position
});

export const covers = {
  starfishFront: file('starfish-front'),
  starfishBack: file('starfish-back'),
  caravanFront: file('caravan-front'),
  caravanBack: file('caravan-back')
};

const STARFISH = 'When the Mystic Meets a Starfish';
const CARAVAN = 'Caravan to the Cosmos';

const P = {
  // The poet
  redWall: photo('poet-red-wall-open-book', `Madhushree Das holding open her debut collection, ${STARFISH}`, 'With her debut collection', '50% 30%'),
  vinesBook: photo('poet-vines-with-book', `Madhushree Das holding ${STARFISH} in a garden`, 'Among the vines', '50% 35%'),
  terraceBook: photo('poet-terrace-with-book', `Madhushree Das holding up a copy of ${STARFISH}`, 'On the terrace', '45% 30%'),
  stripedWall: photo('poet-striped-wall', `Madhushree Das with ${STARFISH}`, 'At the red door'),
  terraceGarden: photo('poet-terrace-garden', `Madhushree Das with her book on a garden terrace`, 'On the garden terrace'),
  vinesFull: photo('poet-vines-full', `Madhushree Das standing at a garden gate with her book`, 'At the garden gate'),
  portraitGarden: photo('poet-portrait-garden', 'Portrait of Madhushree Das in a garden', 'Portrait', '50% 40%'),
  portraitFlower: photo('poet-portrait-flower', 'Portrait of Madhushree Das with a white flower in her hair', 'Portrait', '50% 40%'),
  blackJacket: photo('poet-black-jacket', 'Portrait of Madhushree Das', 'Portrait', '62% 30%'),
  brickArch: photo('poet-brick-arch', 'Madhushree Das with her book beneath an old brick arch', 'Beneath the old arch', '50% 45%'),
  goldenFrame: photo('poet-golden-frame', `Madhushree Das holding ${STARFISH}`, 'The mystic and her starfish', '50% 30%'),
  courtyardStarfish: {
    id: 'poet-courtyard-starfish',
    src: newGalleryAddition,
    thumb: newGalleryAddition,
    width: 3391,
    height: 3416,
    alt: `Madhushree Das in a blue lace dress holding ${STARFISH}`,
    caption: `With ${STARFISH}`,
    position: '62% 35%'
  },

  // The books
  together: photo('books-together-piano', `${CARAVAN} and ${STARFISH} resting on sheet music`, 'Both collections, side by side'),
  starfishTulips: photo('starfish-tulips', `${STARFISH} among spring tulips`, STARFISH),
  caravanTulips: photo('caravan-tulips', `${CARAVAN} among spring tulips`, CARAVAN),
  starfishYellow: photo('starfish-yellow-tulips', `${STARFISH} beside yellow tulips`, STARFISH),
  caravanAllium: photo('caravan-allium', `${CARAVAN} among white spring flowers`, CARAVAN),
  caravanForgetMeNots: photo('caravan-forget-me-nots', `${CARAVAN} with blue forget-me-nots`, CARAVAN),
  starfishPiano: photo('starfish-piano', `${STARFISH} on a piano with sheet music`, STARFISH),
  caravanPiano: photo('caravan-piano', `${CARAVAN} on a piano with sheet music`, CARAVAN),
  starfishKeys: photo('starfish-piano-keys', `${STARFISH} lying across piano keys`, STARFISH),
  caravanRose: photo('caravan-rose', `${CARAVAN} with a blue rose keepsake box`, CARAVAN),
  starfishRose: photo('starfish-rose', `${STARFISH} with a blue rose keepsake box`, STARFISH),
  starfishLake: photo('starfish-lake', `${STARFISH} held up against a green lakeside`, STARFISH),
  starfishRailing: photo('starfish-railing', `${STARFISH} propped on a blue railing by the water`, STARFISH),
  starfishWrap: photo('starfish-wrap', `Full wraparound cover of ${STARFISH}`, 'Front and back cover'),
  caravanWrap: photo('caravan-wrap', `Full wraparound cover of ${CARAVAN}`, 'Front and back cover'),
  caravanAutumn: photo('caravan-autumn', `${CARAVAN} on dark wood among autumn leaves, a snail shell and white butterflies`, CARAVAN),
  starfishAutumn: photo('starfish-autumn', `${STARFISH} on dark wood among autumn leaves, a snail shell and white butterflies`, STARFISH),

  // Inside the pages
  februaryLove: photo('page-february-love', 'The poem February Love, printed on a book page beside a columbine flower', 'February Love', '50% 20%'),
  outOfMany: photo('page-out-of-many', 'The poem Out of Many You Shine, on an open book page beside a white tulip', 'Out of Many You Shine'),
  perennialFlowers: photo('page-perennial-flowers', 'The poem Garden of Perennial Flowers, on a book page among peony leaves', 'Garden of Perennial Flowers'),
  lastKiss: photo('page-last-kiss', 'The poem Last Kiss, on a book page beside lilac blossoms', 'Last Kiss', '50% 20%'),
  findMeAName: photo('page-find-me-a-name', 'The poem Find Me a Name, across an open book with a sprig of lilac', 'Find Me a Name'),
  afterlife: photo('page-afterlife', 'The poem Life and the Afterlife, across an open book framed by leaves', 'Life and the Afterlife'),
  lightInDarkness: photo('page-light-in-darkness', 'The poem Light in the Darkness, seen through rose stems and thorns', 'Light in the Darkness', '50% 15%'),
  lost: photo('page-lost', 'The poem Lost, on a page held among bluebells and magnolia petals', 'Lost'),

  // New gallery additions (typewriter & autumn flatlays)
  newGal1: {
    id: 'new-gallery-1',
    src: newGal1,
    thumb: newGal1,
    width: 4,
    height: 3,
    alt: `The poem Last Kiss beside a vintage typewriter and ${CARAVAN}`,
    caption: 'Last Kiss'
  },
  newGal2: {
    id: 'new-gallery-2',
    src: newGal2,
    thumb: newGal2,
    width: 4,
    height: 3,
    alt: 'The poem Collide resting in a vintage typewriter in dappled sunlight',
    caption: 'Collide'
  },
  newGal3: {
    id: 'new-gallery-3',
    src: newGal3,
    thumb: newGal3,
    width: 1,
    height: 1,
    alt: `${CARAVAN} arranged on an ornate plate with autumn leaves and flowers`,
    caption: CARAVAN
  },
  newGal4: {
    id: 'new-gallery-4',
    src: newGal4,
    thumb: newGal4,
    width: 3,
    height: 4,
    alt: `${STARFISH} arranged on an ornate plate with autumn leaves and seed pods`,
    caption: STARFISH
  },
  newGal5: {
    id: 'new-gallery-5',
    src: newGal5,
    thumb: newGal5,
    width: 3,
    height: 4,
    alt: `The poem Collide in a vintage typewriter beside ${CARAVAN}`,
    caption: 'Collide'
  },
  newGal6: {
    id: 'new-gallery-6',
    src: newGal6,
    thumb: newGal6,
    width: 3,
    height: 4,
    alt: `${STARFISH} and ${CARAVAN} on a wooden table with a vintage typewriter and tea`,
    caption: 'Both collections with typewriter'
  },
  newGal7: {
    id: 'new-gallery-7',
    src: newGal7,
    thumb: newGal7,
    width: 3,
    height: 4,
    alt: `${CARAVAN} beside a quill pen, inkwell, sheet music and vintage typewriter`,
    caption: CARAVAN
  },
  newGal8: {
    id: 'new-gallery-8',
    src: newGal8,
    thumb: newGal8,
    width: 3,
    height: 4,
    alt: `${CARAVAN} and ${STARFISH} leaning against a vintage typewriter displaying Silence of Stars`,
    caption: 'Silence of Stars'
  },
  newGalG1: {
    id: 'new-gallery-g1',
    src: newGalG1,
    thumb: newGalG1,
    width: 3,
    height: 4,
    alt: `${CARAVAN} and ${STARFISH} resting on sunlit grass beside purple crocus flowers and a honeybee`,
    caption: 'Both collections in the grass'
  },
  newGalG2: {
    id: 'new-gallery-g2',
    src: newGalG2,
    thumb: newGalG2,
    width: 3,
    height: 4,
    alt: `${CARAVAN} nestled among yellow, orange, white and red spring tulips`,
    caption: CARAVAN
  },
  newGalG3: {
    id: 'new-gallery-g3',
    src: newGalG3,
    thumb: newGalG3,
    width: 3,
    height: 4,
    alt: `${STARFISH} framed by bright yellow fringed tulips and green leaves`,
    caption: STARFISH
  }
};

// Flyers: poem collages and book promotions. Files live in src/assets/flyers/ as
// "flyer-<n>.webp" (1600px) and "flyer-<n>-sm.webp" (720px); the .jpg/.png originals are not served.
import collageAddition from '../assets/collage_addition.jpg';

const flyerFiles = import.meta.glob('../assets/flyers/*.webp', { eager: true, import: 'default' });
const flyer = (n, [width, height], alt) => ({
  id: `flyer-${n}`,
  src: flyerFiles[`../assets/flyers/flyer-${n}.webp`],
  thumb: flyerFiles[`../assets/flyers/flyer-${n}-sm.webp`],
  width,
  height,
  alt
});

export const FLYERS = [
  // Book flyers (two to a row on phones, sharing a shape).
  flyer(4, [509, 720], `Book flyer for ${STARFISH} and ${CARAVAN}, with the covers, buy-now QR codes and contact details for Mystic Mithi`),
  flyer(5, [509, 720], `Book flyer with Madhushree Das holding ${STARFISH}, both book covers and her quote: Poetry is the entropy of the Universe, ecstatic!`)
];

export const COLLAGES = [
  // Poem collages, shown under their own "Collages" heading on /portfolio.
  flyer(1, [480, 720], 'Poem collage: Sunshine in a Rainbow, Sinned with Words and Light in the Darkness, set beside illustrations of a rainbow, two lovers and a rose'),
  flyer(2, [480, 720], `Poem collage: lines from ${CARAVAN} and Trail of Thames, with the book cover, a red rose and a water lily`),
  flyer(3, [480, 720], 'Poem collage: Story, Incarnation and Riviera to the Rhine, with bluebells, a cross against the sun and the Rhine'),
  {
    id: 'collage-4',
    src: collageAddition,
    thumb: collageAddition,
    width: 1846,
    height: 2461,
    alt: 'Poem collage by Madhushree Das (Mystic Mithi)'
  }
];

// The original watercolours behind the two covers. Files live in src/assets/book_cover_art/ as
// "cover-art-<book>.jpg" (1200px) and "cover-art-<book>-sm.jpg" (720px), JPG with the colour profile kept;
// the numbered originals there are not served.
const coverArtFiles = import.meta.glob('../assets/book_cover_art/cover-art-*.jpg', { eager: true, import: 'default' });
const coverArt = (book, [width, height], alt) => ({
  id: `cover-art-${book}`,
  src: coverArtFiles[`../assets/book_cover_art/cover-art-${book}.jpg`],
  thumb: coverArtFiles[`../assets/book_cover_art/cover-art-${book}-sm.jpg`],
  width,
  height,
  alt
});

const COVER_ART = [
  coverArt('starfish', [720, 1029], `Original watercolour for the cover of ${STARFISH}: two pale starfish on a blue and sandy shore`),
  coverArt('caravan', [720, 982], `Original watercolour for the cover of ${CARAVAN}: a white dove in flight through gold and violet skies`)
];

// The photographer's book photographs. Files live in src/assets/book_photograph/ as
// "book-photo-<name>.webp" (1600px long side) and "book-photo-<name>-sm.webp" (900px); the numbered
// originals there are not served.
const bookPhotoFiles = import.meta.glob('../assets/book_photograph/book-photo-*.webp', { eager: true, import: 'default' });
const bookPhoto = (name, [width, height], alt) => ({
  id: `book-photo-${name}`,
  src: bookPhotoFiles[`../assets/book_photograph/book-photo-${name}.webp`],
  thumb: bookPhotoFiles[`../assets/book_photograph/book-photo-${name}-sm.webp`],
  width,
  height,
  alt
});

const BOOK_PHOTOS = [
  bookPhoto('clouds', [900, 675], 'Golden clouds rising over a line of trees in morning mist, photographed by Thomas Raethel'),
  bookPhoto('magnolia', [700, 900], 'Pink magnolia blossoms against a clear blue sky, photographed by Thomas Raethel')
];

// Photo tiles are all cropped to 3:4; these photos need a different crop there than elsewhere.
const tileCrop = (p, position) => ({ ...p, position });

// Gallery page: author photos, then book photos (the books, then pages from inside them); the page then
// adds bookPhotoGroups below as its third heading. The flyers were taken off the Gallery (2026-12-12);
// they stay on the About page.
// Photos sit in even 3:4 tiles so rows line up; an `uncropped` section keeps each image whole.
export const galleryGroups = [
  {
    id: 'author',
    label: 'Author Photos',
    // Six photos: two even rows of three.
    threeAcross: true,
    photos: [
      P.redWall, P.vinesBook, P.stripedWall,
      P.vinesFull, P.terraceGarden, P.courtyardStarfish
    ]
  },
  {
    id: 'books',
    label: 'Book Photos',
    photos: [
      P.together, P.starfishTulips, P.starfishPiano, P.caravanPiano,
      P.februaryLove, P.perennialFlowers,
      P.lightInDarkness, P.lost, tileCrop(P.findMeAName, '0% 50%'),
      P.newGal1, P.newGal2, P.newGal3, P.newGal4,
      P.newGal5, P.newGal6, P.newGal7, P.newGal8,
      P.newGalG1, P.newGalG2, P.newGalG3
    ]
  }
];

// Books page, below the book cards, and the Gallery's last section: one heading, "Book Cover Art & Book Photography", over the cover
// paintings with the artist's credit, then the book photographs with the photographer's credit.
// A credit is plain text, or a profile { role, name, place, handle, href } with a View Profile button.
export const bookPhotoGroups = [
  {
    id: 'cover-art',
    label: 'Book Cover Art & Book Photography',
    coverArt: {
      photos: COVER_ART,
      credits: [{
        role: 'Book Cover Art by',
        name: 'Sandy Tuzinski',
        place: 'USA'
      }]
    },
    photos: []
  },
  {
    id: 'book-photographs',
    ariaLabel: 'Book photographs',
    coverArt: {
      photos: BOOK_PHOTOS,
      credits: [{
        role: 'Book Photographs by',
        name: 'Thomas Raethel',
        place: 'GERMANY',
        handle: '@_lenarto_',
        href: 'https://www.instagram.com/_lenarto_/'
      }]
    },
    photos: []
  }
];

// Poems page: photographed pages from her collections.
export const pagePhotos = [
  P.findMeAName, P.februaryLove, P.lastKiss, P.outOfMany, P.perennialFlowers, P.lightInDarkness,
  P.afterlife, P.lost
];

// Home page photo strip (kept clear of the photos used in the book features above it).
export const homeMoments = [P.redWall, P.together, P.lastKiss, P.caravanForgetMeNots, P.vinesBook];

// Home "My Latest" / "My Debut" sections: styled photos, so the covers shown in
// "Explore the Books" just above aren't repeated.
export const homeFeatures = {
  caravan: P.caravanAutumn,
  starfish: P.starfishAutumn
};

// About page photo trio.
export const aboutPhotos = [P.portraitFlower, P.vinesBook, P.brickArch];

// Home "From Her Pages" background.
export const pagesBackdrop = P.findMeAName.src;

// Extra views on each book's page, after the front cover (which comes from the book record).
export const bookPhotos = {
  'when-the-mystic-meets-a-starfish': [
    { id: 'starfish-back', src: covers.starfishBack, thumb: covers.starfishBack, alt: `Back cover of ${STARFISH}`, caption: 'Back cover' },
    P.starfishWrap,
    P.starfishTulips,
    P.starfishRailing
  ],
  'caravan-to-the-cosmos': [
    { id: 'caravan-back', src: covers.caravanBack, thumb: covers.caravanBack, alt: `Back cover of ${CARAVAN}`, caption: 'Back cover' },
    P.caravanWrap,
    P.caravanAllium,
    P.caravanTulips,
    P.caravanForgetMeNots
  ]
};
