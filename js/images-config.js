/**
 * SkyLine Travel - صور محلية (تعمل بدون إنترنت وبدون JavaScript)
 * ضع صورك في: assets/images/
 */
const SKYLINE_IMG_BASE = 'assets/images/';

function skylineImg(filename) {
  return SKYLINE_IMG_BASE + filename;
}

const SKYLINE_IMAGES = {
  fallback: skylineImg('fallback.jpg'),

  hero1: skylineImg('hero1.jpg'),
  hero2: skylineImg('hero2.jpg'),
  hero3: skylineImg('hero3.jpg'),

  travel: skylineImg('travel.jpg'),
  about: skylineImg('about.jpg'),

  turkey: skylineImg('turkey.jpg'),
  dubai: skylineImg('dubai.jpg'),
  paris: skylineImg('paris.jpg'),
  maldives: skylineImg('maldives.jpg'),
  italy: skylineImg('italy.jpg'),
  saudi: skylineImg('saudi.jpg'),
  thailand: skylineImg('thailand.jpg'),
  london: skylineImg('london.jpg'),

  turkey2: skylineImg('turkey.jpg'),
  dubai2: skylineImg('dubai.jpg'),
  paris2: skylineImg('paris.jpg'),
  maldives2: skylineImg('maldives.jpg'),
  italy2: skylineImg('italy.jpg'),
  saudi2: skylineImg('saudi.jpg'),
  thailand2: skylineImg('thailand.jpg'),
  london2: skylineImg('london.jpg'),

  honeymoon: skylineImg('honeymoon.jpg'),
  family: skylineImg('family.jpg'),
  adventure: skylineImg('adventure.jpg'),
  luxury: skylineImg('luxury.jpg'),

  beach: skylineImg('beach.jpg'),
  mountain: skylineImg('mountain.jpg'),
  road: skylineImg('road.jpg'),
  lake: skylineImg('lake.jpg'),

  client1: skylineImg('client1.jpg'),
  client2: skylineImg('client2.jpg'),
  client3: skylineImg('client3.jpg'),

  blog1: skylineImg('travel.jpg'),
  blog2: skylineImg('dubai.jpg'),
  blog3: skylineImg('hero1.jpg')
};

const SKYLINE_IMG_MAP = {
  Turkey: 'turkey',
  Dubai: 'dubai',
  Paris: 'paris',
  Maldives: 'maldives',
  Italy: 'italy',
  Saudi: 'saudi',
  'Saudi Arabia': 'saudi',
  Thailand: 'thailand',
  London: 'london',
  Honeymoon: 'honeymoon',
  Family: 'family',
  Adventure: 'adventure',
  Luxury: 'luxury',
  Travel: 'travel',
  'Luxury travel': 'travel',
  About: 'about',
  Beach: 'beach',
  Lake: 'lake',
  Road: 'road',
  Mountain: 'mountain',
  Blog: 'blog1',
  Client: 'client1',
  Video: 'travel'
};
