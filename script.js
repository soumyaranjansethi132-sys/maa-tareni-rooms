const SITE_DATA = {
  name: 'Maa Tareni Rooms',
  phone: '7008702427',
  email: 'soumyaranjansethi132@gmail.com',
  hero: {
    title: 'Maa Tareni Rooms',
    subtitle: 'Experience room rental  effortless booking.',
    label: ' stays made simple'
  },
  sections: {
    about: 'Maa Tareni Rooms is designed for guests who value quality, comfort . Each space is styled for a smooth stay , and a calm environment , professionals, and families.',
    contactNote: 'start booking now.'
  }
};

const ROOMS = [
  { id: 'room-1', name: 'Room 1', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-2', name: 'Room 2', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-3', name: 'Room 3', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-4', name: 'Room 4', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1505693416391-03399f8f4d98?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-5', name: 'Room 5', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-6', name: 'Room 6', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1505691723518-36a3e79c5a5c?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-7', name: 'Room 7', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1551882547-ff91daa2f083?auto=format&fit=crop&w=1200&q=80' },
  { id: 'room-8', name: 'Room 8', features: ['Bedroom', 'Attached Bathroom', 'Kitchen'], img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80' }
];

const DEFAULT_REVIEWS = [
  { name: 'Anita', rating: 5, text: 'Spotless rooms and attentive staff.' },
  { name: 'Rohit', rating: 5, text: 'Great location and peaceful stay.' },
  { name: 'Priya', rating: 4, text: 'Comfortable rooms, will come back.' }
];

const STORAGE_KEYS = {
  reviews: 'mtr_reviews',
  availability: 'mtr_availability'
};

const FEATURE_ICONS = {
  Bedroom: '🛏️',
  'Attached Bathroom': '🛁',
  Kitchen: '🍽️'
};

const elements = {
  roomsGrid: document.getElementById('roomsGrid'),
  availabilityList: document.getElementById('availabilityList'),
  selectRoom: document.getElementById('selectRoom'),
  reviewsGrid: document.getElementById('reviewsGrid'),
  bookingForm: document.getElementById('bookingForm'),
  reviewForm: document.getElementById('reviewForm'),
  formMessage: document.getElementById('formMessage'),
  reviewMessageBox: document.getElementById('reviewMessageBox'),
  reviewName: document.getElementById('reviewName'),
  reviewRating: document.getElementById('reviewRating'),
  reviewMessage: document.getElementById('reviewMessage'),
  backToTop: document.getElementById('backToTop'),
  loadingOverlay: document.getElementById('loadingOverlay'),
  navToggle: document.getElementById('navToggle'),
  header: document.querySelector('.site-header'),
  navLinks: document.querySelectorAll('.nav a'),
  callBtn: document.getElementById('callBtn'),
  bookNowBtn: document.getElementById('bookNow'),
  bookNowTopBtn: document.getElementById('bookNowTop'),
  checkAvailabilityBtn: document.getElementById('checkAvailability')
};

function getAvailability() {
  const saved = localStorage.getItem(STORAGE_KEYS.availability);
  if (!saved) {
    return ROOMS.reduce((acc, room) => ({ ...acc, [room.id]: true }), {});
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return ROOMS.reduce((acc, room) => ({ ...acc, [room.id]: true }), {});
  }
}

function setAvailability(value) {
  localStorage.setItem(STORAGE_KEYS.availability, JSON.stringify(value));
}

function getReviews() {
  const saved = localStorage.getItem(STORAGE_KEYS.reviews);
  if (!saved) return DEFAULT_REVIEWS.slice().reverse();
  try {
    return JSON.parse(saved).reverse();
  } catch (error) {
    return DEFAULT_REVIEWS.slice().reverse();
  }
}

function saveReviews(reviews) {
  localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews.slice().reverse()));
}

function buildRoomCard(room, available) {
  const card = document.createElement('article');
  card.className = 'room-card';
  card.innerHTML = `
    <div class="room-image-wrap">
      <img class="room-image" src="${room.img}" alt="${room.name}">
    </div>
    <div class="room-tag ${available ? 'available' : 'occupied'}">${available ? 'Available' : 'Occupied'}</div>
    <div class="room-meta">
      <div class="room-name">${room.name}</div>
      <div class="room-details">
        ${room.features.map(feature => `
          <div class="room-detail">
            <span class="detail-icon" aria-hidden="true">${FEATURE_ICONS[feature] || '✔️'}</span>
            <span>${feature}</span>
          </div>
        `).join('')}
      </div>
      <div class="contact-book"><button class="btn primary" type="button" data-room="${room.id}">Contact for Booking</button></div>
    </div>
  `;
  return card;
}

function renderRooms() {
  const availability = getAvailability();
  elements.roomsGrid.innerHTML = '';
  ROOMS.forEach(room => {
    const card = buildRoomCard(room, availability[room.id]);
    elements.roomsGrid.appendChild(card);
  });
  elements.roomsGrid.querySelectorAll('.contact-book button').forEach(button => {
    button.addEventListener('click', () => scrollToBooking(button.dataset.room));
  });
}

function renderAvailabilityPanel() {
  const availability = getAvailability();
  elements.availabilityList.innerHTML = '';
  ROOMS.forEach(room => {
    const item = document.createElement('div');
    item.className = 'avail-item';
    item.innerHTML = `
      <div>${room.name}</div>
      <div class="toggle">
        <div class="status ${availability[room.id] ? 'available' : 'occupied'}">${availability[room.id] ? 'Available' : 'Occupied'}</div>
        <label class="switch">
          <input type="checkbox" data-room="${room.id}" ${availability[room.id] ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    `;
    elements.availabilityList.appendChild(item);
  });
  elements.availabilityList.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', event => {
      const roomId = event.target.dataset.room;
      const current = getAvailability();
      current[roomId] = event.target.checked;
      setAvailability(current);
      renderRooms();
      renderAvailabilityPanel();
    });
  });
}

function populateRoomSelect() {
  elements.selectRoom.innerHTML = '';
  ROOMS.forEach(room => {
    const option = document.createElement('option');
    option.value = room.id;
    option.textContent = room.name;
    elements.selectRoom.appendChild(option);
  });
}

function renderReviews() {
  const reviews = getReviews();
  elements.reviewsGrid.innerHTML = '';
  reviews.forEach(review => {
    const card = document.createElement('article');
    card.className = 'review';
    card.innerHTML = `
      <h4>${review.name}</h4>
      <div class="stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
      <p>${review.text}</p>
    `;
    elements.reviewsGrid.appendChild(card);
  });
}

function setSiteContent() {
  document.querySelector('.hero-label').textContent = SITE_DATA.hero.label;
  document.querySelector('.title').textContent = SITE_DATA.hero.title;
  document.querySelector('.tagline').textContent = SITE_DATA.hero.subtitle;
  document.querySelector('#about .section-head h2').textContent = 'Your trusted room rental destination';
  document.querySelector('#about p').textContent = SITE_DATA.sections.about;
  document.querySelector('#availability .section-copy').textContent = 'This owner panel uses simple data in script.js. Update room names, availability, images, reviews, and contact details from one place.';
  document.querySelector('#contact .contact-card:nth-child(2) a').textContent = SITE_DATA.email;
  document.querySelector('#contact .contact-card:nth-child(2) a').href = `mailto:${SITE_DATA.email}`;
  document.querySelector('#contact .contact-card:nth-child(1) a').textContent = SITE_DATA.phone;
  document.querySelector('#contact .contact-card:nth-child(1) a').href = `tel:+91${SITE_DATA.phone.replace(/\D/g, '')}`;
  document.querySelector('#contact .contact-card:nth-child(3) p').textContent = SITE_DATA.sections.contactNote;
}

function scrollToBooking(roomId) {
  if (roomId) {
    elements.selectRoom.value = roomId;
  }
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function handleBookingForm(event) {
  event.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const room = elements.selectRoom.value;
  if (!name || !mobile || !room) {
    showFormMessage('Please complete all fields to submit your booking.', true);
    return;
  }
  showFormMessage('Booking request submitted successfully. We will contact you shortly.');
  event.target.reset();
  populateRoomSelect();
}

function handleReviewForm(event) {
  event.preventDefault();
  const name = elements.reviewName.value.trim();
  const rating = Number(elements.reviewRating.value);
  const text = elements.reviewMessage.value.trim();
  if (!name || !rating || !text) {
    showReviewMessage('Please complete all review fields.', true);
    return;
  }
  const reviews = getReviews().reverse();
  reviews.unshift({ name, rating, text });
  saveReviews(reviews);
  renderReviews();
  showReviewMessage('Review submitted successfully. Thank you!');
  event.target.reset();
}

function showFormMessage(message, isError = false) {
  elements.formMessage.textContent = message;
  elements.formMessage.style.color = isError ? '#ff7b7b' : 'var(--gold)';
  setTimeout(() => { elements.formMessage.textContent = ''; }, 6000);
}

function showReviewMessage(message, isError = false) {
  elements.reviewMessageBox.textContent = message;
  elements.reviewMessageBox.style.color = isError ? '#ff7b7b' : 'var(--gold)';
  setTimeout(() => { elements.reviewMessageBox.textContent = ''; }, 6000);
}

function setActiveNavLink() {
  const sections = document.querySelectorAll('main section[id]');
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 110;
    const sectionHeight = section.offsetHeight;
    const link = document.querySelector(`.nav a[href="#${section.id}"]`);
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      link?.classList.add('active');
    } else {
      link?.classList.remove('active');
    }
  });
}

function updateBackToTop() {
  if (window.scrollY > 500) {
    elements.backToTop.classList.add('show');
  } else {
    elements.backToTop.classList.remove('show');
  }
}

function toggleMobileNav() {
  elements.header.classList.toggle('nav-open');
}

function closeMobileNav() {
  elements.header.classList.remove('nav-open');
}

function setupNavigation() {
  elements.navToggle.addEventListener('click', toggleMobileNav);
  elements.navLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      closeMobileNav();
    });
  });
  elements.bookNowBtn.addEventListener('click', () => scrollToBooking());
  elements.bookNowTopBtn.addEventListener('click', () => scrollToBooking());
  elements.checkAvailabilityBtn.addEventListener('click', () => {
    document.getElementById('availability').scrollIntoView({ behavior: 'smooth' });
    closeMobileNav();
  });
  elements.callBtn.addEventListener('click', () => {
    window.location.href = `tel:+91${SITE_DATA.phone.replace(/\D/g, '')}`;
  });
  elements.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function hideLoader() {
  elements.loadingOverlay.classList.add('hidden');
}

window.addEventListener('DOMContentLoaded', () => {
  setSiteContent();
  renderRooms();
  renderAvailabilityPanel();
  populateRoomSelect();
  renderReviews();
  setupNavigation();
  elements.bookingForm.addEventListener('submit', handleBookingForm);
  elements.reviewForm.addEventListener('submit', handleReviewForm);
  window.addEventListener('scroll', () => {
    setActiveNavLink();
    updateBackToTop();
  });
});

window.addEventListener('load', hideLoader);
