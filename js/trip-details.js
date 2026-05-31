/**
 * SkyLine Travel - Trip Details Page Renderer
 */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  function getLang() {
    return localStorage.getItem('skyline-lang') || 'ar';
  }

  function t(key) {
    const lang = getLang();
    const tr = window.SkylineTravel?.translations;
    if (tr && tr[lang] && tr[lang][key]) return tr[lang][key];
    return key;
  }

  function getTripId() {
    return new URLSearchParams(window.location.search).get('id');
  }

  function renderTrip(trip) {
    const lang = getLang();
    const L = (obj) => obj[lang] || obj.ar;

    document.title = `SkyLine Travel | ${L(trip.name)}`;

    $('#trip-hero-bg').style.backgroundImage = `url('${trip.image}')`;
    $('#trip-title').textContent = L(trip.name);
    $('#trip-subtitle').textContent = L(trip.subtitle);
    $('#trip-breadcrumb-name').textContent = L(trip.name);
    $('#trip-rating').textContent = trip.rating;
    $('#trip-duration').textContent = trip.duration;
    $('#trip-group').textContent = trip.groupSize;
    $('#trip-overview').textContent = L(trip.overview);
    $('#trip-price').textContent = `$${trip.price.toLocaleString()}`;
    $('#trip-hotel').textContent = L(trip.hotel);
    $('#trip-flight').textContent = L(trip.flight);
    $('#trip-best-time').textContent = L(trip.bestTime);

    const typeBadge = $('#trip-type-badge');
    const parentLink = $('#trip-breadcrumb-parent');
    if (trip.type === 'package') {
      typeBadge.textContent = t('nav_packages');
      parentLink.href = 'packages.html';
      parentLink.setAttribute('data-i18n', 'nav_packages');
    } else {
      typeBadge.textContent = t('nav_destinations');
      parentLink.href = 'destinations.html';
      parentLink.setAttribute('data-i18n', 'nav_destinations');
    }

    const bookBtn = $('#trip-book-btn');
    bookBtn.href = `booking.html?dest=${trip.bookingDest}`;

    // Gallery
    const galleryEl = $('#trip-gallery');
    galleryEl.innerHTML = trip.gallery.map((src, i) => `
      <div class="col-4">
        <div class="trip-gallery-item ${i === 0 ? 'active' : ''}" data-src="${src}">
          <img src="${src}" alt="${L(trip.name)}">
        </div>
      </div>
    `).join('');

    galleryEl.querySelectorAll('.trip-gallery-item').forEach((item) => {
      item.addEventListener('click', () => {
        galleryEl.querySelectorAll('.trip-gallery-item').forEach((el) => el.classList.remove('active'));
        item.classList.add('active');
        $('#trip-hero-bg').style.backgroundImage = `url('${item.dataset.src}')`;
      });
    });

    // Highlights
    $('#trip-highlights').innerHTML = L(trip.highlights)
      .map((h) => `<li><i class="fas fa-check"></i>${h}</li>`)
      .join('');

    // Itinerary
    $('#trip-itinerary').innerHTML = L(trip.itinerary)
      .map(
        (item) => `
        <div class="trip-timeline-item">
          <div class="trip-timeline-day">${t('trip_day')} ${item.day}</div>
          <div class="trip-timeline-body">
            <h5>${item.title}</h5>
            <p>${item.desc}</p>
          </div>
        </div>`
      )
      .join('');

    // Includes / Excludes
    $('#trip-includes').innerHTML = L(trip.includes)
      .map((x) => `<li><i class="fas fa-check text-success"></i>${x}</li>`)
      .join('');
    $('#trip-excludes').innerHTML = L(trip.excludes)
      .map((x) => `<li><i class="fas fa-times text-danger"></i>${x}</li>`)
      .join('');

    renderRelated(trip.id, lang);

    if (window.SkylineApplyImages) {
      window.SkylineApplyImages.applyAllImages();
    }
  }

  function renderRelated(currentId, lang) {
    const container = $('#trip-related');
    const related = Object.values(TRIPS_DATA)
      .filter((trip) => trip.id !== currentId)
      .slice(0, 3);

    container.innerHTML = related
      .map((trip) => {
        const name = trip.name[lang] || trip.name.ar;
        const sub = trip.subtitle[lang] || trip.subtitle.ar;
        return `
        <div class="col-md-4" data-aos="fade-up">
          <div class="card-3d">
            <div class="card-img-wrap">
              <img src="${trip.image}" alt="${name}">
              <span class="card-badge">$${trip.price}</span>
            </div>
            <div class="card-body">
              <h5>${name}</h5>
              <p class="small text-muted">${sub}</p>
              <div class="card-meta"><span><i class="far fa-clock"></i> ${trip.duration} ${t('days')}</span></div>
              <a href="trip-details.html?id=${trip.id}" class="btn btn-outline-skyline btn-sm w-100 mt-2">${t('view_details')}</a>
            </div>
          </div>
        </div>`;
      })
      .join('');
  }

  function initPage() {
    const id = getTripId();
    const trip = getTripById(id);

    if (!trip) {
      $('#trip-details-wrap').classList.add('d-none');
      $('#trip-not-found').classList.remove('d-none');
      return;
    }

    $('#trip-not-found').classList.add('d-none');
    $('#trip-details-wrap').classList.remove('d-none');
    renderTrip(trip);

    if (typeof AOS !== 'undefined') AOS.refresh();
  }

  document.addEventListener('skyline:langChange', initPage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(initPage, 100));
  } else {
    setTimeout(initPage, 100);
  }
})();
