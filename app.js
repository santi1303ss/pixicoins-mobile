/* ==========================================================================
   PixiCoins — Mobile-First Interactive Prototype
   1 hour = 8 PixiCoins · Unidirectional rating (receiver only)
   ========================================================================== */

const PIXICOINS_PER_HOUR = 8;

function getInitialCreateForm() {
  return {
    step: 1,
    category: 'Tutoring',
    customCategory: '',
    imageDataUrl: '',
    title: '',
    description: '',
    format: 'Virtual',
    location: 'Campus library · Study room 2',
    days: ['Tue', 'Thu'],
    availableSlotOptions: ['10:00–11:00', '14:00–15:00', '16:00–17:00', '18:00–19:00'],
    slots: ['16:00–17:00'],
    customStartTime: '09:00',
  };
}

const state = {
  screen: 'start',
  history: [],
  theme: 'light',
  onboardingStep: 1,
  showTerms: false,
  confirmLogout: false,
  user: {
    name: 'Camila Torres',
    email: 'camila@university.edu',
    program: 'Computer Science · 3rd year',
    balance: 16,
    learnTopics: ['Tutoring', 'Design', 'Coding'],
    shareSkillOptions: ['Tutoring', 'Baking', 'Design', 'Coding'],
    shareSkills: ['Baking'],
  },
  searchQuery: '',
  activeCategory: 'All',
  filtersOpen: false,
  minRating: 'all',
  formatFilter: 'All',
  sortBy: 'recommended',
  selectedServiceId: 'calculus',
  selectedSlotIndex: 0,
  bookingSlotExpanded: false,
  selectedBookingId: 'bk-1',
  activityFilter: 'All',
  selectedProviderName: 'Sofía Martínez',
  editingMyServiceId: null,
  confirmDeleteId: null,
  ratingStars: 0,
  ratingComment: '',
  createForm: getInitialCreateForm(),
  services: [
    {
      id: 'calculus',
      title: 'Calculus I tutoring',
      category: 'Tutoring',
      subject: 'Mathematics',
      format: 'Virtual',
      location: 'Video call inside the app',
      provider: 'Sofía Martínez',
      initials: 'SM',
      avatarColor: '#145AF2',
      rating: 5,
      reviews: 24,
      description: 'Review limits, derivatives, and integrals with exercises adapted to your level. Bring your notes and questions.',
      slots: ['Tue 17 Nov · 16:00', 'Thu 19 Nov · 18:00'],
      visualType: 'calculus',
      imageDataUrl: 'assets/service-calculus.jpg',
    },
    {
      id: 'design',
      title: 'Presentation design',
      category: 'Design',
      subject: 'Design',
      format: 'Virtual',
      location: 'Video call inside the app',
      provider: 'Lucía Fernández',
      initials: 'LF',
      avatarColor: '#0A43C2',
      rating: 4,
      reviews: 18,
      description: 'Organize your presentation and improve its visual hierarchy. We will polish your slides to communicate clearly.',
      slots: ['Tue 17 Nov · 16:00', 'Fri 20 Nov · 15:00'],
      visualType: 'design',
      imageDataUrl: 'assets/service-design.jpg',
    },
    {
      id: 'coding',
      title: 'Python programming',
      category: 'Coding',
      subject: 'Coding',
      format: 'Virtual',
      location: 'Video call inside the app',
      provider: 'Daniel Ríos',
      initials: 'DR',
      avatarColor: '#16181D',
      rating: 5,
      reviews: 31,
      description: 'Practice variables, loops, and functions in Python. Ask questions and build a small program step by step.',
      slots: ['Tue 17 Nov · 16:00', 'Wed 18 Nov · 17:00'],
      visualType: 'coding',
      imageDataUrl: 'assets/service-coding.jpg',
    },
    {
      id: 'baking',
      title: 'Baking for beginners',
      category: 'Practical',
      subject: 'Practical skills',
      format: 'In person',
      location: 'Campus kitchen · Building B, ground floor',
      provider: 'Valentina Díaz',
      initials: 'VD',
      avatarColor: '#996600',
      rating: 5,
      reviews: 12,
      description: 'Learn basic baking techniques in a hands-on campus session. Includes basic ingredients and tools.',
      slots: ['Tue 17 Nov · 16:00', 'Thu 19 Nov · 14:00'],
      visualType: 'baking',
      imageDataUrl: 'assets/service-baking.jpg',
    },
    {
      id: 'carpool',
      title: 'Morning campus carpool',
      category: 'Carpool',
      subject: 'Carpool',
      format: 'In person',
      location: 'North Gate · Main Avenue',
      provider: 'Mateo Silva',
      initials: 'MS',
      avatarColor: '#0A43C2',
      rating: 5,
      reviews: 15,
      description: 'Shared morning ride to the engineering campus with pickup near the central metro station.',
      slots: ['Mon 16 Nov · 08:00', 'Wed 18 Nov · 08:00'],
      visualType: 'carpool',
      imageDataUrl: 'assets/service-carpool.jpg',
    },
  ],
  bookings: [
    {
      id: 'bk-1',
      serviceId: 'calculus',
      title: 'Calculus I tutoring',
      provider: 'Sofía Martínez',
      format: 'Virtual',
      slot: 'Tue 17 Nov · 16:00–17:00',
      location: 'Video call inside the app',
      status: 'Confirmed',
      rated: false,
    },
    {
      id: 'bk-2',
      serviceId: 'baking',
      title: 'Baking for beginners',
      provider: 'Valentina Díaz',
      format: 'In person',
      slot: 'Thu 19 Nov · 14:00–15:00',
      location: 'Campus kitchen · Building B, ground floor',
      status: 'Confirmed',
      rated: false,
    },
    {
      id: 'bk-3',
      serviceId: 'design',
      title: 'Presentation design',
      provider: 'Lucía Fernández',
      format: 'Virtual',
      slot: 'Mon 9 Nov · 15:00–16:00',
      location: 'Video call inside the app',
      status: 'Completed',
      rated: false,
    },
    {
      id: 'bk-4',
      serviceId: 'coding',
      title: 'Python programming',
      provider: 'Daniel Ríos',
      format: 'Virtual',
      slot: 'Wed 4 Nov · 17:00–18:00',
      location: 'Video call inside the app',
      status: 'Completed',
      rated: true,
      ratingGiven: 5,
    },
  ],
  chatByBooking: {
    'bk-1': [
      { from: 'me', text: 'Hi Sofía, can you help me with my integration questions during our session?' },
      { from: 'them', text: 'Of course, Camila! Feel free to send your exercises ahead of time. See you at 16:00.' },
    ],
    'bk-2': [
      { from: 'them', text: 'Hi Camila! Everything is ready in Building B kitchen for Thursday.' },
    ],
    'bk-3': [
      { from: 'me', text: 'Thanks for the slide deck feedback, Lucía!' },
      { from: 'them', text: 'Glad it helped! Good luck with your presentation.' },
    ],
    'bk-4': [
      { from: 'them', text: 'Let me know if you want to review Python dictionaries next time.' },
    ],
  },
  myServices: [
    {
      id: 'my-1',
      title: 'Calculus I tutoring',
      category: 'Tutoring',
      customCategory: '',
      description: 'We solve exercises and review limits, derivatives, and integrals together.',
      format: 'Virtual',
      location: 'Video call within the app',
      days: ['Tue'],
      slots: ['16:00–17:00'],
      slot: 'Tue 17 Nov · 16:00–17:00',
      imageDataUrl: 'assets/service-calculus.jpg',
      status: 'Active',
    },
  ],
  incomingRequests: [
    { id: 'req-1', student: 'Sofía Martínez', detail: 'Calculus I · 1 hour · Virtual · Tue 17 Nov', accepted: false, declined: false },
    { id: 'req-2', student: 'Jonathan Pérez', detail: 'Python basics · 1 hour · Virtual · Wed 18 Nov', accepted: false, declined: false },
    { id: 'req-3', student: 'Valentina Díaz', detail: 'UI review · 1 hour · In person · Thu 19 Nov', accepted: false, declined: false },
  ],
  providingSessions: [],
  reputationReviews: [
    {
      author: 'Sofía Martínez',
      stars: 5,
      quote: '“Explained things very clearly. Thank you!”',
      context: 'Calculus I tutoring · Completed service',
    },
    {
      author: 'Jonathan Pérez',
      stars: 5,
      quote: '“Very patient, with practical examples.”',
      context: 'Python basics · Completed service',
    },
  ],
};

const rootEl = document.getElementById('screen-root');
const mobileNavEl = document.getElementById('mobile-nav');
const desktopNavEl = document.getElementById('desktop-nav');
const desktopBalanceEl = document.getElementById('desktop-balance');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function navigate(screen, options = {}) {
  if (!options.replace && state.screen !== screen) {
    state.history.push(state.screen);
  }
  state.screen = screen;
  document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  rootEl.focus({ preventScroll: true });
}

function goBack(fallback = 'services') {
  const prev = state.history.pop();
  navigate(prev || fallback, { replace: true });
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
}

document.querySelectorAll('[data-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.history = [];
    navigate(btn.getAttribute('data-nav'), { replace: true });
  });
});

const PROVIDER_AVATARS = {
  'Camila Torres': 'assets/avatar-camila.jpg',
  'Sofía Martínez': 'assets/avatar-sofia.jpg',
  'Lucía Fernández': 'assets/avatar-lucia.jpg',
  'Daniel Ríos': 'assets/avatar-daniel.jpg',
  'Valentina Díaz': 'assets/avatar-valentina.jpg',
  'Mateo Silva': 'assets/avatar-mateo.jpg',
};

function renderAvatarContent(name, initials) {
  const src = PROVIDER_AVATARS[name];
  if (src) {
    return `<img class="avatar-img" src="${src}" alt="" />`;
  }
  return escapeHtml(initials);
}

function renderAvatar(name, initials, bgColor = 'var(--color-primary)', extraClass = '') {
  const classes = extraClass ? `avatar ${extraClass}` : 'avatar';
  return `<span class="${classes}" style="background:${bgColor};" aria-hidden="true">${renderAvatarContent(name, initials)}</span>`;
}

function renderServiceMedia(imageDataUrl, visualType, title, height = 128, extraClass = '') {
  if (imageDataUrl) {
    const cls = extraClass ? `service-media-img ${extraClass}` : 'service-media-img';
    const styleAttr = height ? ` style="height:${height}px;"` : '';
    return `<img class="${cls}" src="${imageDataUrl}" alt="${escapeHtml(title)}"${styleAttr} />`;
  }
  return renderServiceVisual(visualType, height || 200);
}

/* Art-directed visuals (~40% of card, theme-aware via CSS variables) */
function renderStartHeroVisual() {
  return `
    <img
      class="service-media-img service-media-img--hero"
      src="assets/hero-campus.jpg"
      alt="University students collaborating with a laptop and notebook on campus"
    />`;
}

function renderServiceVisual(visualType, height = 132) {
  if (visualType === 'calculus') {
    return `
      <div class="service-visual" style="height:${height}px; background:var(--color-accent-surface);">
        <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
          <rect x="20" y="16" width="280" height="88" rx="12" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <text x="38" y="40" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13" font-weight="700">∫ f(x) dx = F(b) − F(a)</text>
          <path d="M40 84 C78 56, 118 92, 156 66 C188 46, 224 80, 272 54" fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round"/>
          <line x1="38" y1="88" x2="278" y2="88" stroke="var(--color-outline)" stroke-width="1.5"/>
        </svg>
      </div>`;
  }
  if (visualType === 'design') {
    return `
      <div class="service-visual" style="height:${height}px; background:var(--color-accent-surface);">
        <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
          <rect x="26" y="20" width="128" height="80" rx="10" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <rect x="38" y="34" width="68" height="10" rx="4" fill="var(--color-primary)"/>
          <rect x="38" y="52" width="98" height="7" rx="3" fill="var(--color-outline)"/>
          <rect x="38" y="65" width="80" height="7" rx="3" fill="var(--color-outline)"/>
          <rect x="166" y="20" width="128" height="80" rx="10" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <rect x="178" y="34" width="48" height="32" rx="6" fill="var(--color-accent-surface)"/>
          <rect x="234" y="34" width="48" height="32" rx="6" fill="var(--color-primary)"/>
          <rect x="178" y="74" width="90" height="7" rx="3" fill="var(--color-outline)"/>
        </svg>
      </div>`;
  }
  if (visualType === 'coding') {
    return `
      <div class="service-visual" style="height:${height}px; background:var(--color-surface); border-bottom:1px solid var(--color-outline);">
        <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
          <rect x="18" y="14" width="284" height="92" rx="10" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <text x="32" y="42" fill="var(--color-accent)" font-family="Inter, sans-serif" font-size="13" font-weight="600">def exchange_skill(hours):</text>
          <text x="32" y="65" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13">    return hours * 8  # 1 hr = 8 PC</text>
          <text x="32" y="88" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="12"># Python exercises &amp; debugging</text>
        </svg>
      </div>`;
  }
  if (visualType === 'carpool') {
    return `
      <div class="service-visual" style="height:${height}px; background:var(--color-accent-surface);">
        <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
          <rect x="20" y="20" width="280" height="80" rx="12" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <circle cx="62" cy="60" r="18" fill="var(--color-accent-surface)" stroke="var(--color-accent)" stroke-width="1.5"/>
          <path d="M54 62h16M57 55h10l3 7v5h-16v-5z" fill="none" stroke="var(--color-accent)" stroke-width="1.5" stroke-linejoin="round"/>
          <text x="96" y="54" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13" font-weight="700">North Gate · Metro Pickup</text>
          <text x="96" y="74" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="12">Shared campus ride · 08:00</text>
        </svg>
      </div>`;
  }
  if (visualType === 'tutoring') {
    return `
      <div class="service-visual" style="height:${height}px; background:var(--color-accent-surface);">
        <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
          <rect x="20" y="20" width="280" height="80" rx="12" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <circle cx="58" cy="60" r="18" fill="var(--color-accent-surface)" stroke="var(--color-accent)" stroke-width="1.5"/>
          <path d="M51 54h14M51 60h10M51 66h12" stroke="var(--color-accent)" stroke-width="1.6" stroke-linecap="round"/>
          <text x="90" y="54" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13" font-weight="700">Peer Tutoring · 1-on-1</text>
          <text x="90" y="73" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="11.5">60 min session · 8 PixiCoins</text>
        </svg>
      </div>`;
  }
  if (visualType === 'other') {
    return `
      <div class="service-visual" style="height:${height}px; background:var(--color-accent-surface);">
        <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
          <rect x="20" y="20" width="280" height="80" rx="12" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
          <circle cx="58" cy="60" r="18" fill="var(--color-accent-surface)" stroke="var(--color-accent)" stroke-width="1.5"/>
          <path d="M58 51v18M49 60h18" stroke="var(--color-accent)" stroke-width="1.8" stroke-linecap="round"/>
          <text x="90" y="54" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13" font-weight="700">Campus Skill · Peer Exchange</text>
          <text x="90" y="73" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="11.5">60 min session · 8 PixiCoins</text>
        </svg>
      </div>`;
  }
  return `
    <div class="service-visual" style="height:${height}px; background:var(--color-surface); border-bottom:1px solid var(--color-outline);">
      <svg viewBox="0 0 320 120" width="100%" height="100%" aria-hidden="true">
        <rect x="20" y="20" width="280" height="80" rx="12" fill="var(--color-surface-raised)" stroke="var(--color-outline)"/>
        <circle cx="58" cy="60" r="18" fill="var(--color-accent-surface)" stroke="var(--color-rating)" stroke-width="1.5"/>
        <path d="M51 62h14l-1.5 6h-11L51 62zM50 61c0-3 2.5-5 5-5 1-2 5-2 6 0 2.5 0 5 2 5 5" fill="none" stroke="var(--color-rating)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="90" y="54" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13" font-weight="700">Campus Kitchen · Bldg B</text>
        <text x="90" y="73" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="11.5">Hands-on · Tools included</text>
      </svg>
    </div>`;
}

function getAverageReputation() {
  if (!state.reputationReviews.length) return 5;
  const total = state.reputationReviews.reduce((acc, r) => acc + r.stars, 0);
  return Math.round(total / state.reputationReviews.length);
}

const SERVICE_REVIEW_SAMPLES = {
  calculus: [
    { author: 'Mateo Rojas · Engineering', stars: 5, text: 'Explained limits and derivatives step by step using my own class notes.' },
    { author: 'Lucía Fernández · Architecture', stars: 5, text: 'Super patient and clear. I felt ready for my midterm in one hour.' },
  ],
  design: [
    { author: 'Daniel Ríos · Computer Science', stars: 5, text: 'Helped me simplify 18 cluttered slides into a clean, readable deck.' },
    { author: 'Sofía Martínez · Mathematics', stars: 4, text: 'Great feedback on typography hierarchy and spacing.' },
  ],
  coding: [
    { author: 'Valentina Díaz · Design', stars: 5, text: 'Walked me through loops and functions without rushing. Very clear examples.' },
    { author: 'Mateo Rojas · Engineering', stars: 5, text: 'Fixed my homework bug and taught me how to test edge cases myself.' },
  ],
  baking: [
    { author: 'Camila Torres · Computer Science', stars: 5, text: 'Fun, practical session in the campus kitchen. Left with clear measurements.' },
  ],
  carpool: [
    { author: 'Sofía Martínez · Mathematics', stars: 5, text: 'Punctual pickup near North Gate and smooth ride to campus.' },
  ],
};

function getServiceReviews(svc) {
  if (!svc || svc.rating === null || svc.reviews === 0) return [];
  if (Array.isArray(svc.reviewItems) && svc.reviewItems.length) return svc.reviewItems;
  return SERVICE_REVIEW_SAMPLES[svc.id] || [];
}

function getVisualTypeForCategory(category) {
  const visualMap = {
    Tutoring: 'tutoring',
    Design: 'design',
    Coding: 'coding',
    Carpool: 'carpool',
    Practical: 'baking',
    Other: 'other',
  };
  return visualMap[category] || 'other';
}

function getFilteredServices() {
  const query = state.searchQuery.trim().toLowerCase();
  const minRatingNum = state.minRating === 'all' ? 0 : Number(state.minRating);
  return state.services
    .filter((svc) => {
      const catMatch = state.activeCategory === 'All' || svc.category === state.activeCategory;
      const formatMatch = state.formatFilter === 'All' || svc.format === state.formatFilter;
      const ratingMatch = minRatingNum === 0 || (svc.rating !== null && svc.rating >= minRatingNum);
      const textMatch =
        !query ||
        svc.title.toLowerCase().includes(query) ||
        svc.subject.toLowerCase().includes(query) ||
        svc.provider.toLowerCase().includes(query);
      return catMatch && formatMatch && ratingMatch && textMatch;
    })
    .sort((a, b) => (state.sortBy === 'rating' ? (b.rating || 0) - (a.rating || 0) : 0));
}

function renderServiceGridCards(filtered) {
  if (!filtered.length) {
    return `<div class="surface-card"><p class="t-body-strong">No services match "${escapeHtml(state.searchQuery)}"</p><p class="t-sm">Try another keyword or switch category to All.</p></div>`;
  }
  return filtered
    .map(
      (svc) => `
      <article class="service-card">
        ${renderServiceMedia(svc.imageDataUrl, svc.visualType, svc.title, 128)}
        <div class="service-card-body">
          <div class="service-card-top">
            <div>
              <p class="t-sm-strong t-accent">${escapeHtml(svc.subject)} · ${escapeHtml(svc.format)}</p>
              <h2 class="t-body-strong" style="margin-top:2px;">
                <button type="button" class="card-trigger" data-open-service="${svc.id}">${escapeHtml(svc.title)}</button>
              </h2>
            </div>
            <div class="service-meta-right">
              <p class="t-body-strong">8 PC</p>
              <p class="t-sm">60 min</p>
            </div>
          </div>
          <div class="provider-row">
            ${renderAvatar(svc.provider, svc.initials, svc.avatarColor)}
            <span class="t-sm-strong">${escapeHtml(svc.provider)}</span>
            ${
              svc.rating !== null
                ? `<span class="t-sm t-rating">★ ${Math.round(svc.rating)}</span><span class="t-sm">(${svc.reviews})</span>`
                : `<span class="t-sm-strong t-accent">New</span>`
            }
          </div>
        </div>
      </article>`
    )
    .join('');
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function clearFieldError(input) {
  if (!input) return;
  input.removeAttribute('aria-invalid');
  const errEl = input.parentElement?.querySelector(`.t-error[data-error-for="${input.id}"]`);
  if (errEl) errEl.remove();
}

function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  if (!input) return false;
  input.setAttribute('aria-invalid', 'true');
  let errEl = input.parentElement?.querySelector(`.t-error[data-error-for="${inputId}"]`);
  if (!errEl) {
    errEl = document.createElement('p');
    errEl.className = 't-error';
    errEl.setAttribute('data-error-for', inputId);
    errEl.setAttribute('role', 'alert');
    input.insertAdjacentElement('afterend', errEl);
  }
  errEl.textContent = message;
  return true;
}

function renderTopHeader(title, backTarget = 'services') {
  return `
    <header class="top-header">
      <button type="button" class="icon-btn" data-back="${backTarget}" aria-label="Go back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <span class="top-header-title">${escapeHtml(title)}</span>
      <span style="width:44px;height:44px;" aria-hidden="true"></span>
    </header>
  `;
}

function updateNavChrome() {
  const tabScreens = ['services', 'my-services', 'activity', 'profile'];
  const authScreens = ['start', 'login', 'signup', 'onboarding', 'welcome'];
  const showDesktop = !authScreens.includes(state.screen);
  const showMobileTabs = tabScreens.includes(state.screen);

  desktopNavEl.hidden = !showDesktop;
  mobileNavEl.hidden = !showMobileTabs;
  rootEl.classList.toggle('no-bottom-nav', !showMobileTabs);
  rootEl.classList.toggle('narrow-view', ['start', 'login', 'signup', 'onboarding', 'welcome', 'create', 'preview-service', 'published', 'booking', 'booking-confirmed', 'insufficient', 'accepted', 'rate', 'rated'].includes(state.screen));
  rootEl.classList.toggle('medium-view', ['profile', 'settings', 'wallet', 'reputation', 'help', 'profile-details', 'user-profile', 'preferences', 'rewards', 'requests', 'chat', 'session'].includes(state.screen));
  rootEl.classList.toggle('detail-view', state.screen === 'detail');

  desktopBalanceEl.textContent = `${state.user.balance} PixiCoin${state.user.balance === 1 ? '' : 's'}`;

  const activeTab =
    ['services', 'detail', 'booking', 'insufficient', 'user-profile'].includes(state.screen)
      ? 'services'
      : ['my-services', 'create', 'preview-service', 'published', 'requests', 'accepted'].includes(state.screen)
      ? 'my-services'
      : ['activity', 'chat', 'session', 'rate', 'rated'].includes(state.screen)
      ? 'activity'
      : 'profile';

  document.querySelectorAll('.bottom-nav-item, .desktop-link').forEach((el) => {
    const target = el.getAttribute('data-nav');
    if (target === activeTab) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
}

function render() {
  updateNavChrome();
  const s = state.screen;
  let html = '';

  if (s === 'start') {
    html = `
      <div class="brand-row">
        <div class="brand-lockup">
          <span class="brand-mark" aria-hidden="true">P</span>
          <span class="brand-name">PixiCoins</span>
        </div>
      </div>
      ${renderStartHeroVisual()}
      <div class="field-group" style="gap:12px;">
        <h1 class="t-display">Exchange skills with your campus community</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">Offer what you know and request help from verified students. Every 1 hour of service equals 8 PixiCoins.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="signup">Create an account</button>
        <button type="button" class="btn btn-outline" data-go="login">Log in</button>
        <p class="t-sm" style="text-align:center;">Verified with your @university.edu email</p>
      </div>
    `;
  } else if (s === 'login') {
    html = `
      ${renderTopHeader('Log in', 'start')}
      <div class="field-group">
        <h1 class="t-h1">Welcome back</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">Log in to your university account to continue.</p>
      </div>
      <form id="login-form" class="field-group" style="gap:16px;" novalidate>
        <div class="field-group">
          <label class="field-label" for="login-email">University email</label>
          <input class="field-input" id="login-email" type="email" value="${escapeHtml(state.user.email)}" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="login-pass">Password</label>
          <input class="field-input" id="login-pass" type="password" placeholder="Enter your password" required />
        </div>
        <div class="btn-stack">
          <button type="submit" class="btn btn-primary">Log in</button>
          <button type="button" class="btn btn-ghost" data-go="signup">New to PixiCoins? Create an account</button>
        </div>
      </form>
    `;
  } else if (s === 'signup') {
    html = `
      ${renderTopHeader('Create an account', 'start')}
      <div class="field-group">
        <h1 class="t-h1">Your community awaits</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">Create your account to start exchanging skills on campus.</p>
      </div>
      <form id="signup-form" class="field-group" style="gap:14px;" novalidate>
        <div class="field-group">
          <label class="field-label" for="signup-name">Full name</label>
          <input class="field-input" id="signup-name" type="text" value="${escapeHtml(state.user.name)}" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="signup-email">University email</label>
          <input class="field-input" id="signup-email" type="email" value="${escapeHtml(state.user.email)}" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="signup-pass">Password</label>
          <input class="field-input" id="signup-pass" type="password" placeholder="Create a secure password" required />
        </div>
        <div class="btn-stack">
          <button type="submit" class="btn btn-primary">Create an account</button>
          <p class="t-sm" style="text-align:center;">
            By creating an account, you accept the
            <button type="button" class="link-action t-sm-strong t-accent" data-action="toggle-terms" aria-expanded="${state.showTerms}">Terms of Use</button>.
          </p>
          ${
            state.showTerms
              ? `<div class="surface-card" role="region" aria-label="Terms of Use" style="gap:6px;">
                   <p class="t-sm-strong">Campus Timebank Terms</p>
                   <p class="t-sm">Every 1 hour of peer service equals 8 PixiCoins. Accounts are verified with @university.edu and ratings are submitted only by the student receiving the service.</p>
                 </div>`
              : ''
          }
          <button type="button" class="btn btn-ghost" data-go="login">Already have an account? Log in</button>
        </div>
      </form>
    `;
  } else if (s === 'onboarding') {
    const topics = ['Tutoring', 'Design', 'Coding', 'Campus carpool'];
    const skills = ['Tutoring', 'Baking', 'Design', 'Coding'];
    const obStep = state.onboardingStep || 1;
    html = `
      ${renderTopHeader(obStep === 1 ? 'Personalize (1/2)' : 'Personalize (2/2)', 'signup')}
      <div class="field-group" style="gap:6px;">
        <p class="t-sm-strong t-accent">Step ${obStep} of 2</p>
        <h1 class="t-h1">${obStep === 1 ? 'Topics you want to learn' : 'Skills you can share'}</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">${
          obStep === 1
            ? 'Pick areas where you might need help this semester.'
            : 'Pick skills you can offer to earn PixiCoins.'
        }</p>
      </div>
      ${
        obStep === 1
          ? `<div class="choice-grid">
               ${topics
                 .map((t) => {
                   const active = state.user.learnTopics.includes(t);
                   return `<button type="button" class="choice-tile" data-toggle-learn="${escapeHtml(t)}" aria-pressed="${active}"><span>${escapeHtml(t)}</span><span>${active ? '✓' : ''}</span></button>`;
                 })
                 .join('')}
             </div>
             <div class="btn-stack">
               <button type="button" class="btn btn-primary" data-action="onboarding-next">Next: Skills to share</button>
             </div>`
          : `<div class="choice-grid">
               ${skills
                 .map((t) => {
                   const active = state.user.shareSkills.includes(t);
                   return `<button type="button" class="choice-tile" data-toggle-share="${escapeHtml(t)}" aria-pressed="${active}"><span>${escapeHtml(t)}</span><span>${active ? '✓' : ''}</span></button>`;
                 })
                 .join('')}
             </div>
             <div class="surface-card">
               <p class="t-sm-strong">PixiCoins work for all campus services</p>
               <p class="t-sm">1 hour = 8 PixiCoins. Request or offer any service anytime.</p>
             </div>
             <div class="btn-stack">
               <button type="button" class="btn btn-primary" data-go="welcome">Save and continue</button>
               <button type="button" class="btn btn-outline" data-action="onboarding-prev">Back</button>
             </div>`
      }
    `;
  } else if (s === 'welcome') {
    html = `
      <div class="brand-row">
        <div>
          <h1 class="t-h1">Hi, ${escapeHtml(state.user.name.split(' ')[0])}</h1>
          <p class="t-body" style="color:var(--color-text-secondary);">Your account is ready</p>
        </div>
        ${renderAvatar(state.user.name, 'CT', 'var(--color-primary)', 'avatar-lg')}
      </div>
      <div class="balance-hero">
        <div>
          <p class="balance-hero-sub">Your starting balance</p>
          <p class="balance-hero-title">${state.user.balance} PixiCoins</p>
          <p class="balance-hero-sub">Equal to ${Math.floor(state.user.balance / PIXICOINS_PER_HOUR)} hours of campus help</p>
        </div>
        <span class="balance-hero-coin">PC</span>
      </div>
      <div class="accent-card">
        <p class="t-body-strong">+16 welcome PixiCoins</p>
        <p class="t-sm">Use your welcome credits to book any service, or offer your own skills anytime to earn more.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">How PixiCoins work</p>
        <p class="t-sm">1 hour = 8 PixiCoins across all services. Request tutoring, design, coding, or carpool. Offer your skills anytime in My services.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="services">Explore campus services</button>
      </div>
    `;
  } else if (s === 'services') {
    const categories = ['All', 'Tutoring', 'Design', 'Coding', 'Carpool', 'Practical'];
    const query = state.searchQuery.trim().toLowerCase();
    const filtered = getFilteredServices();

    const hasActiveFilters = state.minRating !== 'all' || state.formatFilter !== 'All' || state.sortBy !== 'recommended';
    const hasAnyFilter = hasActiveFilters || state.activeCategory !== 'All' || Boolean(query);

    html = `
      <div class="brand-row">
        <div>
          <h1 class="t-h1">Hi, ${escapeHtml(state.user.name.split(' ')[0])}</h1>
          <p class="t-sm">Campus timebank · 1 hour = 8 PixiCoins</p>
        </div>
        <button type="button" class="avatar avatar-lg" style="background:var(--color-primary);" data-go="profile" aria-label="Open profile">${renderAvatarContent(state.user.name, 'CT')}</button>
      </div>
      <button type="button" class="balance-hero desktop-hide-balance" data-go="wallet" style="width:100%;text-align:left;">
        <div>
          <p class="balance-hero-sub" style="font-weight:600;">Your available balance</p>
          <p class="balance-hero-title">${state.user.balance} PixiCoin${state.user.balance === 1 ? '' : 's'}</p>
          <p class="balance-hero-sub">Invest in your knowledge.</p>
        </div>
        <span class="balance-hero-coin" aria-hidden="true">PC</span>
      </button>
      <div class="search-row">
        <div class="search-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input id="service-search" type="search" placeholder="Search skills or subjects" value="${escapeHtml(state.searchQuery)}" aria-label="Search campus services" />
        </div>
        <button type="button" class="search-filter-btn ${hasActiveFilters ? 'has-active' : ''}" data-action="toggle-filters" aria-expanded="${state.filtersOpen}" aria-label="Filter by rating, format or sort">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="7" y1="12" x2="17" y2="12" />
            <line x1="10" y1="18" x2="14" y2="18" />
          </svg>
          ${hasActiveFilters ? '<span class="filter-dot" aria-hidden="true"></span>' : ''}
        </button>
      </div>
      ${
        state.filtersOpen
          ? `
        <div class="fp-anchor">
          <div class="fp-popover" role="region" aria-label="Service filters">
            <div class="fp-popover-head">
              <div class="fp-popover-title">
                <p class="t-body-strong">Filters</p>
                <span class="t-sm">${filtered.length} ${filtered.length === 1 ? 'service' : 'services'}</span>
              </div>
              <div class="fp-popover-actions">
                ${hasActiveFilters ? '<button type="button" class="link-action t-sm-strong t-accent" data-action="reset-filters">Reset</button>' : ''}
                <button type="button" class="icon-btn fp-close-btn" data-action="toggle-filters" aria-label="Close filters">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="field-group" style="gap:6px;">
              <span class="t-sm-strong">Minimum rating</span>
              <div class="segmented segmented-3" role="group" aria-label="Minimum rating">
                <button type="button" class="segmented-btn" data-filter-rating="all" aria-pressed="${state.minRating === 'all'}">Any</button>
                <button type="button" class="segmented-btn" data-filter-rating="4" aria-pressed="${state.minRating === '4'}">★ 4+</button>
                <button type="button" class="segmented-btn" data-filter-rating="5" aria-pressed="${state.minRating === '5'}">★ 5</button>
              </div>
            </div>
            <div class="field-group" style="gap:6px;">
              <span class="t-sm-strong">Session format</span>
              <div class="segmented segmented-3" role="group" aria-label="Session format">
                <button type="button" class="segmented-btn" data-filter-format="All" aria-pressed="${state.formatFilter === 'All'}">All</button>
                <button type="button" class="segmented-btn" data-filter-format="Virtual" aria-pressed="${state.formatFilter === 'Virtual'}">Virtual</button>
                <button type="button" class="segmented-btn" data-filter-format="In person" aria-pressed="${state.formatFilter === 'In person'}">In person</button>
              </div>
            </div>
            <div class="field-group" style="gap:6px;">
              <span class="t-sm-strong">Sort by</span>
              <div class="segmented" role="group" aria-label="Sort services">
                <button type="button" class="segmented-btn" data-sort-by="recommended" aria-pressed="${state.sortBy === 'recommended'}">Featured</button>
                <button type="button" class="segmented-btn" data-sort-by="rating" aria-pressed="${state.sortBy === 'rating'}">Highest rated</button>
              </div>
            </div>
          </div>
        </div>`
          : ''
      }
      <div class="filter-row" role="group" aria-label="Filter by category">
        ${categories
          .map((cat) => `<button type="button" class="filter-tab" data-category="${cat}" aria-pressed="${state.activeCategory === cat}">${cat}</button>`)
          .join('')}
      </div>
      <div class="brand-row">
        <h2 class="t-h2">For you</h2>
        ${hasAnyFilter ? '<button type="button" class="link-action t-sm-strong t-accent" data-action="reset-all-services">Reset all</button>' : ''}
      </div>
      <p id="services-results-status" class="sr-only" aria-live="polite">${filtered.length} service${filtered.length === 1 ? '' : 's'} shown</p>
      <div id="services-grid-mount" class="services-grid">
        ${renderServiceGridCards(filtered)}
      </div>
    `;
  } else if (s === 'detail') {
    const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
    const isOwnService = svc.provider === state.user.name;
    const hasSlots = Array.isArray(svc.slots) && svc.slots.length > 0;
    const safeSlotIndex = hasSlots ? Math.min(state.selectedSlotIndex, svc.slots.length - 1) : 0;
    const selectedSlotLabel = hasSlots ? svc.slots[safeSlotIndex] : 'No slots available';
    const hasEnoughBalance = state.user.balance >= PIXICOINS_PER_HOUR;
    const ratingDisplay = svc.rating !== null ? (Number.isInteger(svc.rating) ? svc.rating : svc.rating.toFixed(1)) : null;
    const serviceReviews = getServiceReviews(svc);
    html = `
      ${renderTopHeader('Service details', 'services')}
      <div class="detail-layout">
        <div class="detail-main">
          <div class="field-group detail-hero-group" style="gap:16px;">
            ${renderServiceMedia(svc.imageDataUrl, svc.visualType, `${svc.title} preview`, null, 'service-media-img--detail')}
            <div>
              <h1 class="t-h1">${escapeHtml(svc.title)}</h1>
              <div class="brand-row" style="margin-top:6px;">
                <p class="t-sm">${escapeHtml(svc.subject)} · ${escapeHtml(svc.format)} · 60 min</p>
                <span class="t-body-strong t-accent">8 PixiCoins</span>
              </div>
              <p class="t-sm" style="margin-top:2px;">Exchange rule: 1 hour = 8 PixiCoins</p>
            </div>
            <button
              type="button"
              class="list-row"
              data-open-provider="${escapeHtml(svc.provider)}"
              aria-label="${escapeHtml(`View ${svc.provider} profile, verified university member${ratingDisplay !== null ? `, rated ${ratingDisplay} out of 5 from ${svc.reviews} reviews` : ', new listing'}`)}"
            >
              <div class="provider-row">
                ${renderAvatar(svc.provider, svc.initials, svc.avatarColor, 'avatar-lg')}
                <div>
                  <p class="t-body-strong">${escapeHtml(svc.provider)}</p>
                  <p class="t-sm t-accent">Verified @university.edu</p>
                  ${
                    ratingDisplay !== null
                      ? `<p class="t-sm t-rating">★ ${ratingDisplay} (${svc.reviews} reviews)</p>`
                      : `<p class="t-sm t-accent">New listing</p>`
                  }
                </div>
              </div>
              <span class="t-body-strong" aria-hidden="true">›</span>
            </button>
          </div>
          <div class="field-group detail-about-group" style="gap:6px;">
            <h2 class="t-h2">About this service</h2>
            <p class="t-body" style="color:var(--color-text-secondary);">${escapeHtml(svc.description)}</p>
          </div>
          <div class="field-group detail-reviews-group" style="gap:10px;">
            <h2 class="t-h2">${
              serviceReviews.length && svc.reviews > serviceReviews.length
                ? `Recent reviews (${serviceReviews.length} of ${svc.reviews})`
                : 'Recent reviews'
            }</h2>
            ${
              serviceReviews.length
                ? `<div class="detail-reviews-list">
                    ${serviceReviews
                      .map(
                        (rev) => `
                      <div class="surface-card" style="gap:6px;">
                        <div class="brand-row">
                          <span class="t-sm-strong">${escapeHtml(rev.author)}</span>
                          <span class="t-sm t-rating">★ ${rev.stars}</span>
                        </div>
                        <p class="t-sm" style="color:var(--color-text-secondary);">${escapeHtml(rev.text)}</p>
                      </div>`
                      )
                      .join('')}
                  </div>`
                : `<div class="surface-card">
                    <p class="t-sm">New listing — no reviews yet. Only the student receiving a session can leave a rating.</p>
                  </div>`
            }
          </div>
        </div>
        <aside class="detail-aside">
          ${
            isOwnService
              ? `
                <div class="accent-card">
                  <p class="t-sm-strong">This is your active listing</p>
                  <p class="t-sm">Other students can request your available slots for 8 PixiCoins per 60-minute session.</p>
                </div>
                <button type="button" class="btn btn-outline" data-go="my-services">Manage in My services</button>
              `
              : `
                <div class="detail-balance-row">
                  <span class="t-sm">Your balance</span>
                  <span class="t-sm-strong ${hasEnoughBalance ? 't-accent' : 't-error'}">${state.user.balance} PixiCoins${hasEnoughBalance ? '' : ' · Need 8 PC'}</span>
                </div>
                <div class="field-group" style="gap:8px;">
                  <h2 class="t-body-strong">Select available slot</h2>
                  ${
                    hasSlots
                      ? `<div class="choice-grid" role="group" aria-label="Select available slot">
                          ${svc.slots
                            .map(
                              (slot, idx) => `
                            <button type="button" class="choice-tile" data-select-slot="${idx}" aria-pressed="${safeSlotIndex === idx}">
                              <span>${escapeHtml(slot)}</span>
                              <span data-slot-check aria-hidden="true">${safeSlotIndex === idx ? '✓' : ''}</span>
                            </button>`
                            )
                            .join('')}
                        </div>`
                      : `<div class="surface-card">
                          <p class="t-sm">No upcoming slots listed right now. Check back later.</p>
                        </div>`
                  }
                </div>
                <div class="accent-card">
                  <p class="t-sm-strong">${svc.format === 'Virtual' ? 'How we meet' : 'Where we meet'}</p>
                  <p class="t-sm">${escapeHtml(svc.location)}</p>
                </div>
                ${
                  hasEnoughBalance
                    ? `
                      <button type="button" class="btn btn-primary detail-aside-cta" data-action="start-booking" ${hasSlots ? '' : 'disabled'}>Book session</button>
                      <p class="t-sm detail-escrow-note">8 PC reserved on booking · transferred only after you confirm completion.</p>
                    `
                    : `
                      <button type="button" class="btn btn-primary detail-aside-cta" data-go="create">Offer a service to earn</button>
                      <p class="t-sm t-error detail-escrow-note">You need 8 PC to book this session (current balance: ${state.user.balance} PC).</p>
                    `
                }
              `
          }
        </aside>
      </div>
      ${
        isOwnService
          ? ''
          : `<div class="detail-mobile-bar">
              <div class="detail-mobile-bar-meta" aria-live="polite">
                <span class="t-body-strong t-accent">8 PixiCoins · 60 min</span>
                ${
                  hasEnoughBalance
                    ? `<span class="t-sm" data-mobile-slot-label>${escapeHtml(selectedSlotLabel)}</span>`
                    : `<span class="t-sm t-error">Need 8 PC · Balance: ${state.user.balance} PC</span>`
                }
              </div>
              ${
                hasEnoughBalance
                  ? `<button type="button" class="btn btn-primary" data-action="start-booking" ${hasSlots ? '' : 'disabled'}>Book session</button>`
                  : `<button type="button" class="btn btn-primary" data-go="create">Offer a service</button>`
              }
            </div>`
      }
    `;
  } else if (s === 'booking') {
    const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
    const selectedSlot = svc.slots[state.selectedSlotIndex] || svc.slots[0];
    const remaining = state.user.balance - PIXICOINS_PER_HOUR;
    html = `
      ${renderTopHeader('Confirm booking', 'detail')}
      <div class="field-group" style="gap:4px;">
        <h2 class="t-h1">Your booking</h2>
        <p class="t-body" style="color:var(--color-text-secondary);">Review your session details before reserving 8 PixiCoins.</p>
      </div>
      <div class="surface-card" style="gap:14px;">
        <div class="provider-row">
          ${renderAvatar(svc.provider, svc.initials, svc.avatarColor)}
          <div>
            <p class="t-body-strong">${escapeHtml(svc.title)}</p>
            <p class="t-sm">Offered by ${escapeHtml(svc.provider)} · Verified</p>
          </div>
        </div>
        <hr style="border:none;border-top:1px solid var(--color-outline);margin:0;" />
        <div class="field-group" style="gap:8px;">
          <div class="brand-row">
            <div>
              <span class="field-label">Selected time (60 min)</span>
              <p class="t-body-strong" style="margin-top:2px;">${escapeHtml(selectedSlot)}</p>
            </div>
            <button type="button" class="link-action t-sm-strong t-accent" data-action="toggle-booking-slot">${state.bookingSlotExpanded ? 'Done' : 'Change'}</button>
          </div>
          ${
            state.bookingSlotExpanded
              ? `<div class="choice-grid" role="group" aria-label="Change available date and time">
                   ${svc.slots
                     .map(
                       (sl, idx) => `
                     <button type="button" class="choice-tile" data-select-slot="${idx}" aria-pressed="${state.selectedSlotIndex === idx}">
                       <span>${escapeHtml(sl)}</span>
                       <span>${state.selectedSlotIndex === idx ? '✓' : ''}</span>
                     </button>`
                     )
                     .join('')}
                 </div>`
              : ''
          }
        </div>
        <div class="field-group" style="gap:4px;">
          <span class="field-label">${svc.format === 'Virtual' ? 'Session format' : 'Campus location'}</span>
          <p class="t-sm">${escapeHtml(svc.format)} · ${escapeHtml(svc.location)}</p>
        </div>
      </div>
      <div class="field-group" style="gap:10px;">
        <h3 class="t-h2">Exchange summary</h3>
        <div class="brand-row">
          <span class="t-body" style="color:var(--color-text-secondary);">${escapeHtml(svc.category)} · 60 minutes</span>
          <span class="t-body-strong">8 PixiCoins</span>
        </div>
        <div class="accent-card">
          <div class="brand-row">
            <span class="t-sm t-accent">Current balance: ${state.user.balance} PC</span>
            <span class="t-sm-strong t-accent">${remaining} PC remaining</span>
          </div>
        </div>
        <p class="t-sm">8 PixiCoins are reserved now and transferred only after you confirm you received the service.</p>
      </div>
      <div class="bottom-cta-dock">
        <button type="button" class="btn btn-primary" data-action="confirm-booking">Confirm booking</button>
        <button type="button" class="btn btn-outline" data-go="services">Keep exploring</button>
      </div>
    `;
  } else if (s === 'booking-confirmed') {
    const bk = state.bookings.find((x) => x.id === state.selectedBookingId) || state.bookings[0];
    html = `
      ${renderTopHeader('Booking confirmed', 'activity')}
      <div class="field-group" style="gap:6px;">
        <h2 class="t-h1">You're booked!</h2>
        <p class="t-body" style="color:var(--color-text-secondary);">Your session is scheduled with ${escapeHtml(bk.provider)}.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">${escapeHtml(bk.title)}</p>
        <p class="t-sm">${escapeHtml(bk.slot)} · ${escapeHtml(bk.format)}</p>
        <p class="t-sm">${escapeHtml(bk.location)}</p>
      </div>
      <div class="accent-card">
        <p class="t-sm-strong t-accent">8 PixiCoins reserved</p>
        <p class="t-sm">Remaining balance: ${state.user.balance} PC. Transferred only after you confirm you received the service.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="activity">View in Activity</button>
        <button type="button" class="btn btn-outline" data-go="services">Explore more services</button>
      </div>
    `;
  } else if (s === 'insufficient') {
    html = `
      ${renderTopHeader('Booking', 'detail')}
      <div class="field-group" style="gap:8px;">
        <h2 class="t-h1">Not enough PixiCoins</h2>
        <p class="t-body" style="color:var(--color-text-secondary);">Share a skill to earn PixiCoins, then come back to book this session.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">You need 8 PixiCoins</p>
        <p class="t-sm">Your current balance is ${state.user.balance} PC. Offer a 1-hour service to your campus community to earn 8 PixiCoins.</p>
      </div>
      <div class="accent-card">
        <p class="t-sm-strong t-accent">No PixiCoins deducted</p>
        <p class="t-sm">Your request was not sent. You can save this service or offer a skill right now.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="create">Offer a service</button>
        <button type="button" class="btn btn-outline" data-go="services">Back to Services</button>
      </div>
    `;
  } else if (s === 'activity') {
    const upcoming = state.bookings.filter((bk) => bk.status !== 'Completed' && !bk.rated);
    const past = state.bookings.filter((bk) => bk.status === 'Completed' || bk.rated);
    const showUpcoming = state.activityFilter === 'All' || state.activityFilter === 'Upcoming';
    const showPast = state.activityFilter === 'All' || state.activityFilter === 'Past';

    const renderBookingCard = (bk, isPast) => {
      const initials = bk.provider.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
      return `
        <div class="surface-card" style="gap:12px;">
          <div class="brand-row" style="align-items:flex-start; gap:8px;">
            <div class="provider-row" style="gap:12px;align-items:flex-start;min-width:0;flex:1;">
              ${renderAvatar(bk.provider, initials, 'var(--color-primary)')}
              <div style="min-width:0;">
                <h3 class="t-body-strong">${escapeHtml(bk.title)}</h3>
                <p class="t-sm">With ${escapeHtml(bk.provider)} · ${escapeHtml(bk.format)}</p>
                <p class="t-sm">${escapeHtml(bk.slot)}</p>
              </div>
            </div>
            <span class="t-sm-strong ${bk.rated ? 't-rating' : 't-accent'}" style="white-space:nowrap;flex-shrink:0;">${
              bk.rated ? `★ ${Math.round(bk.ratingGiven || 5)}` : isPast ? 'Needs rating' : '8 PC'
            }</span>
          </div>
          ${
            isPast
              ? `<div class="choice-grid">
                   ${
                     bk.rated
                       ? `<button type="button" class="btn btn-outline btn-compact" data-rebook-service="${bk.serviceId}">Book again</button>`
                       : `<button type="button" class="btn btn-primary btn-compact" data-rate-booking="${bk.id}">Rate service</button>`
                   }
                   <button type="button" class="btn btn-outline btn-compact" data-open-chat="${bk.id}">Service chat</button>
                 </div>`
              : `<div class="choice-grid">
                   <button type="button" class="btn btn-primary btn-compact" data-open-session="${bk.id}">Open session</button>
                   <button type="button" class="btn btn-outline btn-compact" data-open-chat="${bk.id}">Service chat</button>
                 </div>`
          }
        </div>`;
    };

    html = `
      <div>
        <h1 class="t-h1">Activity</h1>
        <p class="t-sm">Upcoming bookings and completed sessions</p>
      </div>
      <div class="segmented segmented-3" role="group" aria-label="Filter activity">
        <button type="button" class="segmented-btn" data-activity-filter="All" aria-pressed="${state.activityFilter === 'All'}">All (${state.bookings.length})</button>
        <button type="button" class="segmented-btn" data-activity-filter="Upcoming" aria-pressed="${state.activityFilter === 'Upcoming'}">Upcoming (${upcoming.length})</button>
        <button type="button" class="segmented-btn" data-activity-filter="Past" aria-pressed="${state.activityFilter === 'Past'}">Past (${past.length})</button>
      </div>
      <div class="activity-feed">
        ${
          showUpcoming
            ? `<div class="field-group" style="gap:10px;">
                 <h2 class="t-h2">Upcoming</h2>
                 <div class="activity-grid">
                   ${
                     upcoming.length
                       ? upcoming.map((bk) => renderBookingCard(bk, false)).join('')
                       : `<div class="surface-card"><p class="t-sm">No upcoming sessions. Explore campus services to book one.</p></div>`
                   }
                 </div>
               </div>`
            : ''
        }
        ${
          showUpcoming && state.providingSessions.length
            ? `<div class="field-group" style="gap:10px;">
                 <h2 class="t-h2">Providing (${state.providingSessions.length})</h2>
                 <div class="activity-grid">
                   ${state.providingSessions
                     .map(
                       (ps) => `
                       <div class="surface-card" style="gap:8px;">
                         <div class="brand-row" style="align-items:flex-start;gap:8px;">
                           <div>
                             <h3 class="t-body-strong">${escapeHtml(ps.student)}</h3>
                             <p class="t-sm">${escapeHtml(ps.detail)}</p>
                           </div>
                           <span class="t-sm-strong t-accent">+8 PC</span>
                         </div>
                         <p class="t-sm">Accepted · You earn 8 PixiCoins when completed.</p>
                       </div>`
                     )
                     .join('')}
                 </div>
               </div>`
            : ''
        }
        ${
          showPast
            ? `<div class="field-group" style="gap:10px;">
                 <h2 class="t-h2">Past sessions</h2>
                 <div class="activity-grid">
                   ${
                     past.length
                       ? past.map((bk) => renderBookingCard(bk, true)).join('')
                       : `<div class="surface-card"><p class="t-sm">Completed sessions will appear here.</p></div>`
                   }
                 </div>
               </div>`
            : ''
        }
      </div>
    `;
  } else if (s === 'chat') {
    const bk = state.bookings.find((x) => x.id === state.selectedBookingId) || state.bookings[0];
    const messages = state.chatByBooking[bk.id] || [
      { from: 'them', text: `Hi ${state.user.name.split(' ')[0]}! Looking forward to our ${bk.title} session.` },
    ];
    html = `
      ${renderTopHeader(bk.provider, 'activity')}
      <div class="surface-card">
        <p class="t-body-strong">${escapeHtml(bk.title)}</p>
        <p class="t-sm">${escapeHtml(bk.slot)} · ${escapeHtml(bk.format)} · 8 PixiCoins</p>
      </div>
      <div class="chat-thread">
        ${messages
          .map(
            (m) => `
          <div class="chat-bubble ${m.from === 'me' ? 'chat-bubble-sent' : 'chat-bubble-received'}">
            ${escapeHtml(m.text)}
          </div>`
          )
          .join('')}
      </div>
      <form id="chat-form" class="field-group" style="gap:10px;margin-top:auto;">
        <div class="search-row">
          <div class="search-box">
            <input id="chat-input" type="text" placeholder="Write a message..." aria-label="Write a message" />
          </div>
          <button type="submit" class="chat-send-btn" aria-label="Send message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <button type="button" class="btn btn-primary" data-open-session="${bk.id}">Go to ${bk.format === 'Virtual' ? 'virtual' : 'in-person'} session</button>
      </form>
    `;
  } else if (s === 'session') {
    const bk = state.bookings.find((x) => x.id === state.selectedBookingId) || state.bookings[0];
    const isVirtual = bk.format === 'Virtual';
    const providerInitials = bk.provider.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    html = `
      ${renderTopHeader(isVirtual ? 'Your virtual session' : 'Your in-person session', 'activity')}
      <div class="surface-card">
        <p class="t-body-strong">${escapeHtml(bk.title)}</p>
        <p class="t-sm">${escapeHtml(bk.slot)} · ${escapeHtml(bk.format)}</p>
      </div>
      ${
        isVirtual
          ? `<div class="video-stage" role="img" aria-label="Video call with ${escapeHtml(bk.provider)}">
               <span class="video-stage-avatar">${renderAvatarContent(bk.provider, providerInitials)}</span>
               <p class="t-body-strong" style="color:#FFFFFF;">${escapeHtml(bk.provider)}</p>
               <p class="t-sm" style="color:rgba(255,255,255,0.78);">Video call · 24:15</p>
               <div class="video-stage-controls" aria-hidden="true">
                 <span class="video-ctrl-pill">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
                 </span>
                 <span class="video-ctrl-pill">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                 </span>
               </div>
               <div class="video-pip" aria-hidden="true">${renderAvatarContent(state.user.name, 'CT')}</div>
             </div>`
          : `<div class="accent-card" style="padding:20px;">
               <h2 class="t-h2">Meet on campus</h2>
               <p class="t-body-strong t-accent">${escapeHtml(bk.location)}</p>
               <p class="t-sm">Show your student ID at the entrance. Basic tools are included.</p>
             </div>`
      }
      <div class="field-group" style="gap:4px;">
        <p class="t-body-strong">60 minutes · 8 PixiCoins reserved</p>
        <p class="t-body" style="color:var(--color-text-secondary);">${
          isVirtual
            ? 'This session takes place by video call. When it ends, confirm and rate the service.'
            : 'This is an in-person session. Confirm attendance and rate when finished.'
        }</p>
      </div>
      <div class="bottom-cta-dock">
        <button type="button" class="btn btn-primary" data-go="rate">${isVirtual ? 'Finish and rate' : 'Confirm attendance and finish'}</button>
        <button type="button" class="btn btn-outline" data-open-chat="${bk.id}">Open chat</button>
        ${
          state.confirmCancelBookingId === bk.id
            ? `<div class="surface-card" style="gap:10px;border-color:var(--color-error);">
                 <p class="t-sm-strong" style="color:var(--color-error);">Cancel this booking and refund 8 PixiCoins?</p>
                 <div class="choice-grid">
                   <button type="button" class="btn btn-outline btn-compact" data-abort-cancel-booking="true">Keep booking</button>
                   <button type="button" class="btn btn-primary btn-compact" style="background:var(--color-error);" data-confirm-cancel-booking="${bk.id}">Yes, cancel</button>
                 </div>
               </div>`
            : `<button type="button" class="btn btn-ghost" style="color:var(--color-error);" data-ask-cancel-booking="${bk.id}">Cancel booking</button>`
        }
      </div>
    `;
  } else if (s === 'rate') {
    const bk = state.bookings.find((x) => x.id === state.selectedBookingId) || state.bookings[0];
    const providerInitials = bk.provider.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    html = `
      ${renderTopHeader('Rate the service', 'session')}
      <div class="field-group" style="gap:4px;">
        <h1 class="t-h1">How was your service?</h1>
        <p class="t-sm">You can only rate a service you received.</p>
      </div>
      <div class="surface-card">
        <div class="provider-row" style="gap:14px;">
          ${renderAvatar(bk.provider, providerInitials, 'var(--color-primary)', 'avatar-lg')}
          <div>
            <p class="t-body-strong">${escapeHtml(bk.title)}</p>
            <p class="t-sm">Offered by ${escapeHtml(bk.provider)} · ${escapeHtml(bk.format)}</p>
            <p class="t-sm">${escapeHtml(bk.slot)} · 60 min · 8 PixiCoins</p>
          </div>
        </div>
      </div>
      <div class="field-group" style="gap:10px;margin-top:4px;">
        <h3 class="t-body-strong">Your rating</h3>
        <div class="stars-row" role="group" aria-label="Select 1 to 5 stars">
          ${[1, 2, 3, 4, 5]
            .map(
              (n) => `
            <button type="button" class="star-btn ${state.ratingStars >= n ? 'is-active' : ''}" data-star="${n}" aria-label="${n} star${n > 1 ? 's' : ''}" aria-pressed="${state.ratingStars >= n}">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="${state.ratingStars >= n ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </button>`
            )
            .join('')}
        </div>
        <p class="t-sm">${state.ratingStars ? `${state.ratingStars} star${state.ratingStars > 1 ? 's' : ''} selected` : 'Select 1 to 5 stars to continue.'}</p>
      </div>
      <div class="field-group" style="gap:8px;margin-top:4px;">
        <label class="field-label" for="rating-comment">Optional feedback</label>
        <textarea class="field-textarea" id="rating-comment" placeholder="Share how the session helped you...">${escapeHtml(state.ratingComment)}</textarea>
      </div>
      <div class="bottom-cta-dock">
        <div class="accent-card">
          <p class="t-sm-strong">Exchange confirmation</p>
          <p class="t-sm">When you confirm, 1 reserved PixiCoin is transferred to ${escapeHtml(bk.provider)}.</p>
        </div>
        <button type="button" class="btn btn-primary" data-action="submit-rating" ${state.ratingStars === 0 ? 'disabled' : ''}>Confirm service and submit rating</button>
      </div>
    `;
  } else if (s === 'rated') {
    const bk = state.bookings.find((x) => x.id === state.selectedBookingId) || state.bookings[0];
    html = `
      <div style="padding-top:24px;" class="field-group">
        <h1 class="t-h1">Thanks for your feedback</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">Your experience helps the campus community.</p>
      </div>
      <div class="surface-card" style="gap:6px;">
        <p class="t-body-strong">Your rating was submitted</p>
        <p class="t-sm">8 PixiCoins have been transferred to ${escapeHtml(bk.provider)} for ${escapeHtml(bk.title)}.</p>
        ${bk.ratingComment ? `<p class="t-sm" style="font-style:italic;">“${escapeHtml(bk.ratingComment)}”</p>` : ''}
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="services">Explore more services</button>
        <button type="button" class="btn btn-outline" data-go="activity">Back to received services</button>
      </div>
    `;
  } else if (s === 'my-services') {
    const pendingCount = state.incomingRequests.filter((r) => !r.accepted).length;
    html = `
      <div class="brand-row">
        <div>
          <h1 class="t-h1">My services</h1>
          <p class="t-sm">Share a skill · 1 hour = 8 PixiCoins</p>
        </div>
        <button type="button" class="btn btn-primary btn-compact" data-action="new-service" style="width:auto;">+ New</button>
      </div>
      <button type="button" class="list-row list-row-accent" data-go="requests">
        <div>
          <p class="t-body-strong t-accent">Incoming requests (${pendingCount} pending)</p>
          <p class="t-sm">Accept requests and earn 8 PixiCoins per hour</p>
        </div>
        <span class="t-body-strong t-accent" aria-hidden="true">›</span>
      </button>
      <div class="brand-row">
        <h2 class="t-h2">Your services (${state.myServices.length})</h2>
      </div>
      <div class="services-grid">
        ${
          state.myServices.length
            ? state.myServices
                .map(
                  (ms) => `
                <div class="service-card">
                  ${renderServiceMedia(ms.imageDataUrl, getVisualTypeForCategory(ms.category), ms.title, 110)}
                  <div class="service-card-body">
                    <div class="brand-row" style="align-items:flex-start;">
                      <p class="t-body-strong">${escapeHtml(ms.title)}</p>
                      <span class="t-sm-strong ${ms.status === 'Active' ? 't-accent' : ''}">${escapeHtml(ms.status)}</span>
                    </div>
                    <p class="t-sm">${escapeHtml(ms.format)} · ${escapeHtml(ms.slot)}</p>
                    <p class="t-sm">8 PixiCoins · 60 min</p>
                    <div class="my-service-actions">
                      <button type="button" class="btn btn-outline btn-compact" data-edit-my-service="${ms.id}">Edit</button>
                      <button type="button" class="btn btn-outline btn-compact" data-toggle-my-service="${ms.id}">${ms.status === 'Active' ? 'Pause' : 'Resume'}</button>
                      <button type="button" class="btn-icon-danger" data-ask-delete="${ms.id}" aria-label="Delete ${escapeHtml(ms.title)}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                        </svg>
                      </button>
                    </div>
                    ${
                      state.confirmDeleteId === ms.id
                        ? `<div class="confirm-delete-bar">
                             <span class="t-sm-strong">Delete this service?</span>
                             <div style="display:flex;gap:8px;">
                               <button type="button" class="btn btn-outline btn-compact" data-cancel-delete="${ms.id}" style="width:auto;">Cancel</button>
                               <button type="button" class="btn btn-danger-outline btn-compact" data-delete-my-service="${ms.id}" style="width:auto;">Confirm</button>
                             </div>
                           </div>`
                        : ''
                    }
                  </div>
                </div>`
                )
                .join('')
            : `<div class="surface-card" style="text-align:center;padding:24px;">
                 <p class="t-body-strong">No services published yet</p>
                 <p class="t-sm">Create a service to start earning PixiCoins on campus.</p>
                 <button type="button" class="btn btn-primary" data-action="new-service" style="margin-top:8px;">+ Create a new service</button>
               </div>`
        }
      </div>
    `;
  } else if (s === 'create') {
    const isVirtual = state.createForm.format === 'Virtual';
    const isEditing = Boolean(state.editingMyServiceId);
    const step = state.createForm.step || 1;
    html = `
      ${renderTopHeader(isEditing ? 'Edit service' : 'Create a service', 'my-services')}
      <div class="brand-row">
        <p class="t-sm-strong t-accent">You offer · 1 hour = 8 PixiCoins</p>
        <span class="t-sm-strong">Step ${step} of 2</span>
      </div>
      <form id="create-form" class="field-group" style="gap:14px;" novalidate>
        ${
          step === 1
            ? `
        <div class="field-group upload-field-wrap" style="gap:8px;">
          <span class="field-label">Service cover image</span>
          <input type="file" id="create-image-input" class="sr-only" accept="image/*" />
          ${
            state.createForm.imageDataUrl
              ? `
            <div class="upload-preview-card">
              <img src="${state.createForm.imageDataUrl}" alt="Service cover preview" />
              <div class="upload-preview-actions">
                <label for="create-image-input" class="t-sm-strong t-accent" style="cursor:pointer;">Change image</label>
                <button type="button" class="t-sm-strong" style="color:var(--color-error);" data-action="remove-create-image">Remove</button>
              </div>
            </div>`
              : `
            <label for="create-image-input" class="upload-dropzone">
              <span class="upload-icon-circle" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </span>
              <span class="t-body-strong t-accent">Upload service image</span>
              <span class="t-sm">Choose a photo (JPG, PNG, max 5 MB)</span>
            </label>`
          }
        </div>
        <div class="field-group" style="gap:8px;">
          <span class="field-label">Category</span>
          <div class="choice-grid" role="group" aria-label="Service category">
            ${['Tutoring', 'Design', 'Coding', 'Carpool', 'Practical', 'Other']
              .map((c) => {
                const active = state.createForm.category === c;
                return `<button type="button" class="choice-tile" data-create-category="${c}" aria-pressed="${active}"><span>${c === 'Other' ? 'Other (custom)' : c}</span><span>${active ? '✓' : ''}</span></button>`;
              })
              .join('')}
          </div>
          ${
            state.createForm.category === 'Other'
              ? `<input class="field-input" id="create-custom-category" type="text" placeholder="e.g. Languages, Music, Lab help" value="${escapeHtml(state.createForm.customCategory)}" aria-label="Custom category name" required />`
              : ''
          }
        </div>
        <div class="field-group">
          <label class="field-label" for="create-title">Service title</label>
          <input class="field-input" id="create-title" type="text" placeholder="e.g. Private Calculus I lessons" value="${escapeHtml(state.createForm.title)}" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="create-desc">Description</label>
          <textarea class="field-textarea" id="create-desc" placeholder="Describe what you will cover in 60 minutes..." required>${escapeHtml(state.createForm.description)}</textarea>
        </div>
        <div class="btn-stack">
          <button type="button" class="btn btn-primary" data-action="create-next-step">Next: Format &amp; schedule</button>
        </div>`
            : `
        <div class="surface-card" style="gap:10px;">
          <span class="field-label">1. Session type &amp; location</span>
          <div class="segmented" role="group" aria-label="Session format">
            <button type="button" class="segmented-btn" data-format="Virtual" aria-pressed="${isVirtual}">Virtual</button>
            <button type="button" class="segmented-btn" data-format="In person" aria-pressed="${!isVirtual}">In person</button>
          </div>
          ${
            isVirtual
              ? `<p class="t-sm">Video call within the app</p>`
              : `<input class="field-input" id="create-location" type="text" value="${escapeHtml(state.createForm.location)}" aria-label="Campus meeting location" />`
          }
        </div>
        <div class="surface-card" style="gap:12px;">
          <div class="field-group" style="gap:8px;">
            <span class="field-label">2. Available days</span>
            <div class="day-grid" role="group" aria-label="Available days">
              ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
                .map((d) => {
                  const active = state.createForm.days.includes(d);
                  return `<button type="button" class="day-pill" data-create-day="${d}" aria-pressed="${active}">${d}</button>`;
                })
                .join('')}
            </div>
          </div>
          <div class="field-group" style="gap:8px;">
            <span class="field-label">3. Available time slots (1 hour each)</span>
            <div class="choice-grid" role="group" aria-label="Available time slots">
              ${state.createForm.availableSlotOptions
                .map((sl) => {
                  const active = state.createForm.slots.includes(sl);
                  return `<button type="button" class="choice-tile" data-create-slot="${sl}" aria-pressed="${active}"><span>${sl}</span><span>${active ? '✓' : ''}</span></button>`;
                })
                .join('')}
            </div>
            <div class="custom-slot-row">
              <input type="time" id="custom-start-time" class="field-input" value="${escapeHtml(state.createForm.customStartTime)}" aria-label="Custom start time (1 hour duration)" />
              <button type="button" class="btn btn-outline btn-compact" data-action="add-custom-slot">+ Add 1h slot</button>
            </div>
            <p class="t-sm">Need another time? Pick a start time and we add a 60-minute slot automatically.</p>
          </div>
        </div>
        <div class="brand-row">
          <span class="t-sm-strong">${
            state.createForm.days.length && state.createForm.slots.length
              ? `${escapeHtml(state.createForm.days.join(', '))} · ${escapeHtml(state.createForm.slots.join(', '))}`
              : 'Select at least 1 day and 1 time slot'
          }</span>
          <span class="t-sm-strong t-accent">60 min · 8 PixiCoins</span>
        </div>
        <div class="btn-stack">
          <button type="submit" class="btn btn-primary" id="publish-btn" ${
            !state.createForm.days.length || !state.createForm.slots.length ? 'disabled' : ''
          }>${isEditing ? 'Save changes' : 'Preview &amp; Publish service'}</button>
          <button type="button" class="btn btn-outline" data-action="create-prev-step">Back to details</button>
        </div>`
        }
      </form>
    `;
  } else if (s === 'preview-service') {
    const f = state.createForm;
    const categoryLabel = f.category === 'Other' && f.customCategory ? f.customCategory : f.category;
    const visualType = getVisualTypeForCategory(f.category);
    const locationSummary = f.format === 'Virtual' ? 'Virtual · Video call within the app' : `In person · ${f.location}`;
    html = `
      ${renderTopHeader('Preview service', 'create')}
      <div class="field-group" style="gap:4px;">
        <h2 class="t-h1">How students will see it</h2>
        <p class="t-sm">Review your service card before publishing it to the campus catalog.</p>
      </div>
      <div class="service-card">
        ${renderServiceMedia(f.imageDataUrl, visualType, f.title || 'Service preview', 140)}
        <div class="service-card-body">
          <div class="service-card-top">
            <div>
              <p class="t-sm-strong t-accent">${escapeHtml(categoryLabel)} · ${escapeHtml(f.format)}</p>
              <h3 class="t-body-strong" style="margin-top:2px;">${escapeHtml(f.title || 'Untitled service')}</h3>
            </div>
            <div class="service-meta-right">
              <p class="t-body-strong">8 PC</p>
              <p class="t-sm">60 min</p>
            </div>
          </div>
          <p class="t-sm">${escapeHtml(f.description || 'No description provided.')}</p>
          <p class="t-sm">${escapeHtml(locationSummary)}</p>
          <p class="t-sm">Available: ${escapeHtml(f.days.join(', '))} · ${escapeHtml(f.slots.join(', '))}</p>
          <div class="provider-row">
            ${renderAvatar(state.user.name, 'CT', 'var(--color-primary)')}
            <span class="t-sm-strong">${escapeHtml(state.user.name)}</span>
            <span class="t-sm t-accent">Verified</span>
          </div>
        </div>
      </div>
      <div class="bottom-cta-dock">
        <button type="button" class="btn btn-primary" id="confirm-publish-btn" data-action="confirm-publish">Publish service</button>
        <button type="button" class="btn btn-outline" data-go="create">Edit details</button>
      </div>
    `;
  } else if (s === 'published') {
    html = `
      <div style="padding-top:24px;" class="field-group">
        <h1 class="t-h1">Service published</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">Your service is now live on campus. Students can book it for 8 PixiCoins per hour.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">${escapeHtml(state.createForm.title)}</p>
        <p class="t-sm">${escapeHtml(state.createForm.format)} · 8 PixiCoins / hour</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="requests">View incoming requests</button>
        <button type="button" class="btn btn-outline" data-go="my-services">Back to My services</button>
      </div>
    `;
  } else if (s === 'requests') {
    const pending = state.incomingRequests.filter((r) => !r.accepted && !r.declined);
    html = `
      ${renderTopHeader('Incoming requests', 'my-services')}
      <h1 class="t-h2">Pending (${pending.length})</h1>
      <div class="field-group" style="gap:12px;">
        ${
          pending.length
            ? pending
                .map(
                  (r) => `
              <div class="surface-card" style="gap:10px;">
                <div>
                  <p class="t-body-strong">${escapeHtml(r.student)}</p>
                  <p class="t-sm">${escapeHtml(r.detail)}</p>
                </div>
                <div class="choice-grid">
                  <button type="button" class="btn btn-primary btn-compact" data-accept-req="${r.id}">Accept</button>
                  <button type="button" class="btn btn-outline btn-compact" data-decline-req="${r.id}">Decline</button>
                </div>
              </div>`
                )
                .join('')
            : `<div class="surface-card"><p class="t-body-strong">All caught up</p><p class="t-sm">No pending requests right now.</p></div>`
        }
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-outline" data-go="my-services">Back to My services</button>
      </div>
    `;
  } else if (s === 'accepted') {
    html = `
      <div style="padding-top:24px;" class="field-group">
        <h1 class="t-h1">Request accepted</h1>
        <p class="t-body" style="color:var(--color-text-secondary);">Your session is scheduled. You will earn 8 PixiCoins when it completes.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">You receive the ratings</p>
        <p class="t-sm">Only the student receiving your service leaves a rating. Your reputation reflects their feedback.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="reputation">View my reputation</button>
        <button type="button" class="btn btn-outline" data-go="requests">Back to Requests</button>
      </div>
    `;
  } else if (s === 'profile') {
    const avgRep = getAverageReputation();
    html = `
      <h1 class="profile-header-title">Profile</h1>
      <button type="button" class="profile-identity" data-go="profile-details" style="width:100%;" aria-label="View profile details">
        <span class="profile-avatar-lg" aria-hidden="true">${renderAvatarContent(state.user.name, 'CT')}</span>
        <p class="t-h2" style="font-weight:700;margin:0;">${escapeHtml(state.user.name)}</p>
        <p class="t-sm">${escapeHtml(state.user.email)}</p>
      </button>
      <div class="profile-stats-card">
        <button type="button" class="profile-stat-btn" data-go="activity">
          <span class="profile-stat-value">${state.bookings.length}</span>
          <span class="t-sm">Sessions</span>
        </button>
        <button type="button" class="profile-stat-btn" data-go="reputation">
          <span class="profile-stat-value">${avgRep}</span>
          <span class="t-sm">Reputation</span>
        </button>
        <button type="button" class="profile-stat-btn" data-go="wallet">
          <span class="profile-stat-value is-accent">${state.user.balance}</span>
          <span class="t-sm">PixiCoins</span>
        </button>
      </div>
      <div class="profile-menu-list">
        <button type="button" class="profile-menu-row" data-go="reputation">
          <div class="profile-menu-left">
            <span class="profile-icon-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
            <div>
              <p class="t-body-strong">My reputation</p>
              <p class="t-sm">Ratings and reviews you received</p>
            </div>
          </div>
          <span class="t-body" style="color:var(--color-text-secondary);" aria-hidden="true">›</span>
        </button>
        <button type="button" class="profile-menu-row" data-go="wallet">
          <div class="profile-menu-left">
            <span class="profile-icon-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M16 12h4" />
                <circle cx="16" cy="12" r="1" />
              </svg>
            </span>
            <div>
              <p class="t-body-strong">PixiCoins Wallet</p>
              <p class="t-sm">Balance &amp; exchange history · ${state.user.balance} PC</p>
            </div>
          </div>
          <span class="t-body" style="color:var(--color-text-secondary);" aria-hidden="true">›</span>
        </button>
        <button type="button" class="profile-menu-row" data-go="settings">
          <div class="profile-menu-left">
            <span class="profile-icon-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </span>
            <div>
              <p class="t-body-strong">Preferences &amp; Appearance</p>
              <p class="t-sm">Dark mode, skills and account</p>
            </div>
          </div>
          <span class="t-body" style="color:var(--color-text-secondary);" aria-hidden="true">›</span>
        </button>
        <button type="button" class="profile-menu-row" data-go="help">
          <div class="profile-menu-left">
            <span class="profile-icon-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <div>
              <p class="t-body-strong">Help and support</p>
              <p class="t-sm">We are here to help</p>
            </div>
          </div>
          <span class="t-body" style="color:var(--color-text-secondary);" aria-hidden="true">›</span>
        </button>
      </div>
    `;
  } else if (s === 'help') {
    html = `
      ${renderTopHeader('Help and support', 'profile')}
      <div class="field-group" style="gap:4px;">
        <h2 class="t-h1">How can we help?</h2>
        <p class="t-sm">Answers for campus timebank exchanges.</p>
      </div>
      <div class="field-group" style="gap:10px;">
        <div class="surface-card">
          <p class="t-body-strong">How does 1 hour = 8 PixiCoins work?</p>
          <p class="t-sm">Every 60-minute session equals 8 PixiCoins, regardless of the category. You earn 8 PC by offering a service and use 8 PC to book one.</p>
        </div>
        <div class="surface-card">
          <p class="t-body-strong">When are PixiCoins transferred?</p>
          <p class="t-sm">8 PixiCoins are reserved when you book and transferred only after you confirm you received the service.</p>
        </div>
        <div class="surface-card">
          <p class="t-body-strong">Who can leave a rating?</p>
          <p class="t-sm">Only the student receiving the service can rate the session, keeping feedback fair and safe.</p>
        </div>
      </div>
      <form id="help-form" class="field-group" style="gap:10px;margin-top:4px;" novalidate>
        <label class="field-label" for="help-message">Need direct support?</label>
        <textarea class="field-textarea" id="help-message" placeholder="Describe your question or issue with a booking..." required></textarea>
        <div class="bottom-cta-dock" style="padding-top:8px;">
          <button type="submit" class="btn btn-primary">Send message to campus support</button>
          <button type="button" class="btn btn-outline" data-go="profile">Back to Profile</button>
        </div>
      </form>
    `;
  } else if (s === 'profile-details') {
    html = `
      ${renderTopHeader('My profile details', 'profile')}
      <div class="surface-card">
        <p class="t-sm-strong">Full name</p>
        <p class="t-body-strong">${escapeHtml(state.user.name)}</p>
      </div>
      <div class="surface-card">
        <p class="t-sm-strong">University account</p>
        <p class="t-body">${escapeHtml(state.user.email)} · Verified</p>
      </div>
      <div class="surface-card">
        <p class="t-sm-strong">Academic program</p>
        <p class="t-body">${escapeHtml(state.user.program)}</p>
      </div>
      <div class="accent-card">
        <p class="t-sm-strong t-accent">How you use PixiCoins</p>
        <p class="t-sm">Universal campus access: use PixiCoins to book any service or offer your skills anytime.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="preferences">Edit my preferences</button>
        <button type="button" class="btn btn-outline" data-go="profile">Back to My profile</button>
      </div>
    `;
  } else if (s === 'user-profile') {
    const svc = state.services.find((x) => x.provider === state.selectedProviderName) || state.services[0];
    html = `
      ${renderTopHeader('User profile', 'detail')}
      <div class="surface-card">
        <div class="provider-row">
          ${renderAvatar(svc.provider, svc.initials, svc.avatarColor, 'avatar-lg')}
          <div>
            <p class="t-body-strong">${escapeHtml(svc.provider)}</p>
            <p class="t-sm t-accent">Verified @university.edu</p>
            <p class="t-sm t-rating">★ ${Math.round(svc.rating)} (${svc.reviews} reviews)</p>
          </div>
        </div>
      </div>
      <h2 class="t-h2">Services offered</h2>
      <div class="service-card">
        ${renderServiceMedia(svc.imageDataUrl, svc.visualType, svc.title, 120)}
        <div class="service-card-body">
          <p class="t-body-strong">${escapeHtml(svc.title)}</p>
          <p class="t-sm">${escapeHtml(svc.format)} · 60 min · 8 PixiCoins</p>
          <p class="t-sm">${escapeHtml(svc.description)}</p>
        </div>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-open-service="${svc.id}">View service details</button>
        <button type="button" class="btn btn-outline" data-go="services">Back to Services</button>
      </div>
    `;
  } else if (s === 'wallet') {
    const historyItems = [
      ...state.bookings.map((bk) => ({
        label: `${bk.status === 'Confirmed' ? 'Reserved' : 'Completed'} · ${bk.title}`,
        meta: `${bk.provider} · ${bk.slot}`,
        amount: '-8 PC',
      })),
      {
        label: 'Earned · Peer tutoring sessions (4)',
        meta: 'Completed campus services offered by you',
        amount: '+32 PC',
      },
      {
        label: 'Welcome bonus',
        meta: 'Verified @university.edu account',
        amount: '+16 PC',
      },
    ];
    html = `
      ${renderTopHeader('Wallet', 'profile')}
      <div class="balance-hero">
        <div>
          <p class="balance-hero-sub">Available balance</p>
          <p class="balance-hero-title">${state.user.balance} PixiCoin${state.user.balance === 1 ? '' : 's'}</p>
          <p class="balance-hero-sub">1 hour of service = 8 PixiCoins</p>
        </div>
        <span class="balance-hero-coin">PC</span>
      </div>
      <h2 class="t-h2">Exchange history</h2>
      <div class="field-group" style="gap:10px;">
        ${historyItems
          .map(
            (item) => `
          <div class="surface-card">
            <div class="brand-row">
              <p class="t-body-strong">${escapeHtml(item.label)}</p>
              <span class="t-sm-strong ${item.amount.startsWith('+') ? 't-accent' : ''}">${escapeHtml(item.amount)}</span>
            </div>
            <p class="t-sm">${escapeHtml(item.meta)}</p>
          </div>`
          )
          .join('')}
      </div>
      <button type="button" class="list-row list-row-accent" data-go="rewards">
        <div>
          <p class="t-body-strong t-accent">Campus Rewards (Extra)</p>
          <p class="t-sm">Optional extra campus benefits</p>
        </div>
        <span class="t-accent" aria-hidden="true">›</span>
      </button>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="services">Explore services</button>
      </div>
    `;
  } else if (s === 'reputation') {
    const avgRep = getAverageReputation();
    html = `
      ${renderTopHeader('My reputation', 'profile')}
      <div class="balance-hero">
        <div>
          <p class="balance-hero-sub">${escapeHtml(state.user.name.split(' ')[0])} · Your services</p>
          <p class="balance-hero-title">${avgRep} / 5</p>
          <p class="balance-hero-highlight">★ ${state.reputationReviews.length} ratings from people who booked</p>
        </div>
      </div>
      <h2 class="t-h2">What people say about your services</h2>
      <div class="field-group" style="gap:10px;">
        ${state.reputationReviews
          .map(
            (rev) => `
          <div class="surface-card">
            <div class="brand-row">
              <span class="t-body-strong">${escapeHtml(rev.author)}</span>
              <span class="t-sm t-rating">★★★★★</span>
            </div>
            <p class="t-body">${escapeHtml(rev.quote)}</p>
            <p class="t-sm">${escapeHtml(rev.context)}</p>
          </div>`
          )
          .join('')}
      </div>
      <p class="t-sm">Here you only see the reviews you received. You cannot rate your own services.</p>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="profile">Back to My profile</button>
      </div>
    `;
  } else if (s === 'settings') {
    html = `
      ${renderTopHeader('Settings', 'profile')}
      <div class="surface-card">
        <p class="t-body-strong">${escapeHtml(state.user.name)}</p>
        <p class="t-sm">${escapeHtml(state.user.email)} · Verified account</p>
      </div>
      <button type="button" class="list-row" role="switch" aria-checked="${state.theme === 'dark'}" data-action="toggle-theme">
        <div>
          <p class="t-body-strong">Dark mode</p>
          <p class="t-sm">${state.theme === 'light' ? 'Light appearance is active' : 'Dark appearance is active'}</p>
        </div>
        <span class="ui-switch ${state.theme === 'dark' ? 'is-on' : ''}" aria-hidden="true"></span>
      </button>
      <button type="button" class="list-row" data-go="preferences">
        <div>
          <p class="t-body-strong">Learning &amp; sharing preferences</p>
          <p class="t-sm">Topics you want to learn and skills you share</p>
        </div>
        <span aria-hidden="true">›</span>
      </button>
      <button type="button" class="list-row list-row-accent" data-go="rewards">
        <div>
          <p class="t-body-strong t-accent">Rewards (Extra)</p>
          <p class="t-sm">Optional campus benefits with PixiCoins</p>
        </div>
        <span class="t-accent" aria-hidden="true">›</span>
      </button>
      <div class="btn-stack">
        ${
          state.confirmLogout
            ? `<div class="surface-card" style="gap:10px;border-color:var(--color-error);">
                 <p class="t-sm-strong" style="color:var(--color-error);">Log out of PixiCoins?</p>
                 <div class="choice-grid">
                   <button type="button" class="btn btn-outline btn-compact" data-action="cancel-logout">Stay signed in</button>
                   <button type="button" class="btn btn-primary btn-compact" style="background:var(--color-error);" data-action="confirm-logout">Yes, log out</button>
                 </div>
               </div>`
            : `<button type="button" class="btn btn-danger-outline" data-action="logout">Log out</button>`
        }
      </div>
    `;
  } else if (s === 'preferences') {
    const topics = ['Tutoring', 'Design', 'Coding', 'Campus carpool'];
    const skills = state.user.shareSkillOptions;
    html = `
      ${renderTopHeader('Preferences', 'settings')}
      <h2 class="t-h1">Edit your recommendations</h2>
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong">Categories you want to learn</h3>
        <div class="choice-grid">
          ${topics
            .map((t) => {
              const active = state.user.learnTopics.includes(t);
              return `<button type="button" class="choice-tile" data-toggle-learn="${escapeHtml(t)}" aria-pressed="${active}"><span>${escapeHtml(t)}</span><span>${active ? '✓' : ''}</span></button>`;
            })
            .join('')}
        </div>
      </div>
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong">Skills you can share with campus</h3>
        <div class="choice-grid">
          ${skills
            .map((t) => {
              const active = state.user.shareSkills.includes(t);
              return `<button type="button" class="choice-tile" data-toggle-share="${escapeHtml(t)}" aria-pressed="${active}"><span>${escapeHtml(t)}</span><span>${active ? '✓' : ''}</span></button>`;
            })
            .join('')}
        </div>
        <div class="custom-slot-row">
          <input type="text" id="custom-skill-input" class="field-input" placeholder="Add another skill (e.g. Photography)" aria-label="Add custom skill" />
          <button type="button" class="btn btn-outline btn-compact" data-action="add-custom-skill">+ Add</button>
        </div>
      </div>
      <div class="bottom-cta-dock">
        <button type="button" class="btn btn-primary" data-action="save-preferences">Save preferences</button>
      </div>
    `;
  } else if (s === 'rewards') {
    const perks = [
      { title: 'Campus café', cost: 15, desc: 'Snack voucher' },
      { title: 'Cinema pass', cost: 22, desc: 'Single ticket' },
      { title: 'Music perk', cost: 30, desc: '1-month pass' },
      { title: 'Study tools', cost: 40, desc: 'Digital benefit' },
    ];
    html = `
      ${renderTopHeader('Rewards', 'profile')}
      <div class="balance-hero">
        <div>
          <p class="balance-hero-highlight">Extra · Outside the booking flow</p>
          <h2 class="balance-hero-title">Campus benefits</h2>
          <p class="balance-hero-sub">Optional · Use extra PixiCoins here or save them for services.</p>
        </div>
      </div>
      <div class="accent-card">
        <p class="t-sm-strong t-accent">Find a service first</p>
        <p class="t-sm">PixiCoins are designed for peer-to-peer campus exchanges.</p>
      </div>
      <h3 class="t-h2">Optional campus perks</h3>
      <div class="services-grid">
        ${perks
          .map((perk) => {
            const diff = perk.cost - state.user.balance;
            const statusText = diff <= 0 ? 'Available' : `Need ${diff} more PC`;
            return `
              <div class="reward-status-card">
                <div class="brand-row">
                  <p class="t-body-strong">${escapeHtml(perk.title)}</p>
                  <span class="t-sm-strong t-accent">${perk.cost} PC</span>
                </div>
                <p class="t-sm">${escapeHtml(perk.desc)}</p>
                <p class="t-sm-strong">${statusText}</p>
              </div>`;
          })
          .join('')}
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-outline" data-go="wallet">Go to Wallet</button>
      </div>
    `;
  }

let lastRenderedScreen = null;

function getFocusDescriptor(el) {
  if (!el || !rootEl.contains(el)) return null;
  if (el.id) return `#${CSS.escape(el.id)}`;
  const attrs = [
    'data-category',
    'data-filter-rating',
    'data-filter-format',
    'data-sort-by',
    'data-activity-filter',
    'data-star',
    'data-create-category',
    'data-create-day',
    'data-create-slot',
    'data-format',
    'data-toggle-learn',
    'data-toggle-share',
    'data-action',
  ];
  for (const attr of attrs) {
    if (el.hasAttribute(attr)) {
      return `[${attr}="${CSS.escape(el.getAttribute(attr))}"]`;
    }
  }
  return null;
}

  const prevScreen = lastRenderedScreen;
  const focusSelector = prevScreen === state.screen ? getFocusDescriptor(document.activeElement) : null;
  lastRenderedScreen = state.screen;

  rootEl.innerHTML = html;
  bindScreenEvents();

  if (focusSelector) {
    const target = rootEl.querySelector(focusSelector);
    if (target && typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    }
  } else if (prevScreen && prevScreen !== state.screen) {
    rootEl.focus({ preventScroll: true });
  }
}

function bindScreenEvents() {
  rootEl.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => navigate(el.getAttribute('data-go')));
  });

  rootEl.querySelectorAll('[data-back]').forEach((el) => {
    el.addEventListener('click', () => goBack(el.getAttribute('data-back')));
  });

  rootEl.querySelectorAll('[data-action="toggle-theme"]').forEach((el) => {
    el.addEventListener('click', toggleTheme);
  });

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', () => clearFieldError(inp));
    });
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailEl = document.getElementById('login-email');
      const passEl = document.getElementById('login-pass');
      const email = emailEl.value.trim();
      const pass = passEl.value.trim();
      let firstInvalid = null;

      clearFieldError(emailEl);
      clearFieldError(passEl);

      if (!email || !isValidEmail(email)) {
        setFieldError('login-email', 'Enter a valid university email address.');
        firstInvalid = firstInvalid || emailEl;
      }
      if (!pass || pass.length < 4) {
        setFieldError('login-pass', 'Enter your password (at least 4 characters).');
        firstInvalid = firstInvalid || passEl;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      state.user.email = email;
      navigate('services');
    });
  }

  rootEl.querySelectorAll('[data-action="logout"]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmLogout = true;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const cancelLogoutBtn = rootEl.querySelector('[data-action="cancel-logout"]');
  if (cancelLogoutBtn) {
    cancelLogoutBtn.addEventListener('click', () => {
      state.confirmLogout = false;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const confirmLogoutBtn = rootEl.querySelector('[data-action="confirm-logout"]');
  if (confirmLogoutBtn) {
    confirmLogoutBtn.addEventListener('click', () => {
      state.confirmLogout = false;
      state.history = [];
      navigate('start', { replace: true });
    });
  }

  const toggleTermsBtn = rootEl.querySelector('[data-action="toggle-terms"]');
  if (toggleTermsBtn) {
    toggleTermsBtn.addEventListener('click', () => {
      state.showTerms = !state.showTerms;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const obNextBtn = rootEl.querySelector('[data-action="onboarding-next"]');
  if (obNextBtn) {
    obNextBtn.addEventListener('click', () => {
      state.onboardingStep = 2;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const obPrevBtn = rootEl.querySelector('[data-action="onboarding-prev"]');
  if (obPrevBtn) {
    obPrevBtn.addEventListener('click', () => {
      state.onboardingStep = 1;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', () => clearFieldError(inp));
    });
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('signup-name');
      const emailEl = document.getElementById('signup-email');
      const passEl = document.getElementById('signup-pass');
      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      const pass = passEl.value.trim();
      let firstInvalid = null;

      clearFieldError(nameEl);
      clearFieldError(emailEl);
      clearFieldError(passEl);

      if (!name) {
        setFieldError('signup-name', 'Enter your full name.');
        firstInvalid = firstInvalid || nameEl;
      }
      if (!email || !isValidEmail(email)) {
        setFieldError('signup-email', 'Enter a valid @university.edu email.');
        firstInvalid = firstInvalid || emailEl;
      }
      if (!pass || pass.length < 6) {
        setFieldError('signup-pass', 'Use at least 6 characters for your password.');
        firstInvalid = firstInvalid || passEl;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      state.user.name = name;
      state.user.email = email;
      navigate('onboarding');
    });
  }

  rootEl.querySelectorAll('[data-toggle-learn]').forEach((el) => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-toggle-learn');
      const idx = state.user.learnTopics.indexOf(val);
      if (idx >= 0) state.user.learnTopics.splice(idx, 1);
      else state.user.learnTopics.push(val);
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-toggle-share]').forEach((el) => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-toggle-share');
      const idx = state.user.shareSkills.indexOf(val);
      if (idx >= 0) state.user.shareSkills.splice(idx, 1);
      else state.user.shareSkills.push(val);
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const searchInput = document.getElementById('service-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const mount = document.getElementById('services-grid-mount');
      const statusEl = document.getElementById('services-results-status');
      const filtered = getFilteredServices();
      if (statusEl) {
        statusEl.textContent = `${filtered.length} service${filtered.length === 1 ? '' : 's'} shown`;
      }
      if (mount) {
        mount.innerHTML = renderServiceGridCards(filtered);
        mount.querySelectorAll('[data-open-service]').forEach((el) => {
          el.addEventListener('click', () => {
            state.selectedServiceId = el.getAttribute('data-open-service');
            state.selectedSlotIndex = 0;
            state.bookingSlotExpanded = false;
            navigate('detail');
          });
        });
      }
    });
  }

  rootEl.querySelectorAll('[data-category]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activeCategory = el.getAttribute('data-category');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const toggleFiltersBtn = rootEl.querySelector('[data-action="toggle-filters"]');
  if (toggleFiltersBtn) {
    toggleFiltersBtn.addEventListener('click', () => {
      state.filtersOpen = !state.filtersOpen;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const resetFiltersBtn = rootEl.querySelector('[data-action="reset-filters"]');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.minRating = 'all';
      state.formatFilter = 'All';
      state.sortBy = 'recommended';
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  rootEl.querySelectorAll('[data-filter-rating]').forEach((el) => {
    el.addEventListener('click', () => {
      state.minRating = el.getAttribute('data-filter-rating');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-filter-format]').forEach((el) => {
    el.addEventListener('click', () => {
      state.formatFilter = el.getAttribute('data-filter-format');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-sort-by]').forEach((el) => {
    el.addEventListener('click', () => {
      state.sortBy = el.getAttribute('data-sort-by');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const resetAllServicesBtn = rootEl.querySelector('[data-action="reset-all-services"]');
  if (resetAllServicesBtn) {
    resetAllServicesBtn.addEventListener('click', () => {
      state.activeCategory = 'All';
      state.searchQuery = '';
      state.minRating = 'all';
      state.formatFilter = 'All';
      state.sortBy = 'recommended';
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  rootEl.querySelectorAll('[data-open-service]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedServiceId = el.getAttribute('data-open-service');
      state.selectedSlotIndex = 0;
      state.bookingSlotExpanded = false;
      navigate('detail');
    });
  });

  const toggleBookingSlotBtn = rootEl.querySelector('[data-action="toggle-booking-slot"]');
  if (toggleBookingSlotBtn) {
    toggleBookingSlotBtn.addEventListener('click', () => {
      state.bookingSlotExpanded = !state.bookingSlotExpanded;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  rootEl.querySelectorAll('[data-open-provider]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedProviderName = el.getAttribute('data-open-provider');
      navigate('user-profile');
    });
  });

  rootEl.querySelectorAll('[data-select-slot]').forEach((el) => {
    el.addEventListener('click', () => {
      const nextIdx = Number(el.getAttribute('data-select-slot'));
      state.selectedSlotIndex = nextIdx;
      rootEl.querySelectorAll('[data-select-slot]').forEach((tile) => {
        const isSelected = Number(tile.getAttribute('data-select-slot')) === nextIdx;
        tile.setAttribute('aria-pressed', String(isSelected));
        const check = tile.querySelector('[data-slot-check]');
        if (check) check.textContent = isSelected ? '✓' : '';
      });
      const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
      const mobileSlotLabel = rootEl.querySelector('[data-mobile-slot-label]');
      if (mobileSlotLabel && svc && Array.isArray(svc.slots) && svc.slots[nextIdx]) {
        mobileSlotLabel.textContent = svc.slots[nextIdx];
      }
    });
  });

  rootEl.querySelectorAll('[data-action="start-booking"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
      if (!svc || svc.provider === state.user.name || !svc.slots || svc.slots.length === 0) {
        return;
      }
      if (state.user.balance < PIXICOINS_PER_HOUR) {
        navigate('insufficient');
      } else {
        navigate('booking');
      }
    });
  });

  const confirmBookingBtn = rootEl.querySelector('[data-action="confirm-booking"]');
  if (confirmBookingBtn) {
    confirmBookingBtn.addEventListener('click', () => {
      if (state.user.balance < PIXICOINS_PER_HOUR) {
        navigate('insufficient');
        return;
      }
      confirmBookingBtn.disabled = true;
      confirmBookingBtn.textContent = 'Confirming…';
      const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
      const slot = svc.slots[state.selectedSlotIndex] || svc.slots[0];
      const newId = `bk-${Date.now()}`;
      state.user.balance -= PIXICOINS_PER_HOUR;
      state.bookings.unshift({
        id: newId,
        serviceId: svc.id,
        title: svc.title,
        provider: svc.provider,
        format: svc.format,
        slot,
        location: svc.location,
        status: 'Confirmed',
        rated: false,
      });
      state.bookingSlotExpanded = false;
      state.selectedBookingId = newId;
      showToast('Booking confirmed · 8 PixiCoins reserved');
      navigate('booking-confirmed');
    });
  }

  rootEl.querySelectorAll('[data-ask-cancel-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmCancelBookingId = el.getAttribute('data-ask-cancel-booking');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-abort-cancel-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmCancelBookingId = null;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-confirm-cancel-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-confirm-cancel-booking');
      state.bookings = state.bookings.filter((b) => b.id !== id);
      state.user.balance += PIXICOINS_PER_HOUR;
      state.confirmCancelBookingId = null;
      showToast('Booking cancelled · 8 PixiCoins refunded');
      navigate('activity', { replace: true });
    });
  });

  rootEl.querySelectorAll('[data-activity-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activityFilter = el.getAttribute('data-activity-filter');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-rate-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedBookingId = el.getAttribute('data-rate-booking');
      state.ratingStars = 0;
      state.ratingComment = '';
      navigate('rate');
    });
  });

  rootEl.querySelectorAll('[data-rebook-service]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedServiceId = el.getAttribute('data-rebook-service');
      state.selectedSlotIndex = 0;
      navigate('detail');
    });
  });

  rootEl.querySelectorAll('[data-open-session]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedBookingId = el.getAttribute('data-open-session');
      navigate('session');
    });
  });

  rootEl.querySelectorAll('[data-open-chat]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedBookingId = el.getAttribute('data-open-chat');
      navigate('chat');
    });
  });

  const chatForm = document.getElementById('chat-form');
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      const text = input.value.trim();
      if (!text) {
        showToast('Write a message before sending');
        input.focus();
        return;
      }
      const bk = state.bookings.find((x) => x.id === state.selectedBookingId) || state.bookings[0];
      if (!state.chatByBooking[state.selectedBookingId]) {
        state.chatByBooking[state.selectedBookingId] = [
          { from: 'them', text: `Hi ${state.user.name.split(' ')[0]}! Looking forward to our ${bk.title} session.` },
        ];
      }
      state.chatByBooking[state.selectedBookingId].push({ from: 'me', text });
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
      document.getElementById('chat-input')?.focus();
    });
  }

  rootEl.querySelectorAll('[data-star]').forEach((el) => {
    el.addEventListener('click', () => {
      state.ratingStars = Number(el.getAttribute('data-star'));
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const ratingComment = document.getElementById('rating-comment');
  if (ratingComment) {
    ratingComment.addEventListener('input', (e) => {
      state.ratingComment = e.target.value;
    });
  }

  const submitRatingBtn = rootEl.querySelector('[data-action="submit-rating"]');
  if (submitRatingBtn) {
    submitRatingBtn.addEventListener('click', () => {
      const bk = state.bookings.find((x) => x.id === state.selectedBookingId);
      const comment = state.ratingComment.trim();
      if (bk) {
        bk.status = 'Completed';
        bk.rated = true;
        bk.ratingGiven = state.ratingStars;
        bk.ratingComment = comment;
      }
      state.ratingStars = 0;
      state.ratingComment = '';
      navigate('rated');
    });
  }

  const newServiceBtns = rootEl.querySelectorAll('[data-action="new-service"]');
  newServiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.editingMyServiceId = null;
      state.confirmDeleteId = null;
      state.createForm = getInitialCreateForm();
      navigate('create');
    });
  });

  rootEl.querySelectorAll('[data-edit-my-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-edit-my-service');
      const ms = state.myServices.find((x) => x.id === id);
      if (!ms) return;
      state.editingMyServiceId = id;
      state.confirmDeleteId = null;
      const base = getInitialCreateForm();
      state.createForm = {
        ...base,
        category: ms.category || 'Tutoring',
        customCategory: ms.customCategory || '',
        imageDataUrl: ms.imageDataUrl || '',
        title: ms.title || '',
        description: ms.description || '',
        format: ms.format || 'Virtual',
        location: ms.location || base.location,
        days: Array.isArray(ms.days) && ms.days.length ? [...ms.days] : base.days,
        slots: Array.isArray(ms.slots) && ms.slots.length ? [...ms.slots] : base.slots,
      };
      navigate('create');
    });
  });

  rootEl.querySelectorAll('[data-toggle-my-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-toggle-my-service');
      const ms = state.myServices.find((x) => x.id === id);
      if (!ms) return;
      ms.status = ms.status === 'Active' ? 'Paused' : 'Active';
      showToast(ms.status === 'Active' ? 'Service resumed' : 'Service paused');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-ask-delete]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmDeleteId = el.getAttribute('data-ask-delete');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-cancel-delete]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmDeleteId = null;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-delete-my-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-delete-my-service');
      const ms = state.myServices.find((x) => x.id === id);
      state.myServices = state.myServices.filter((x) => x.id !== id);
      if (ms?.linkedServiceId) {
        state.services = state.services.filter((x) => x.id !== ms.linkedServiceId);
      }
      state.confirmDeleteId = null;
      showToast('Service deleted');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const createImageInput = document.getElementById('create-image-input');
  if (createImageInput) {
    createImageInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file (JPG or PNG)');
        createImageInput.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image must be 5 MB or smaller');
        createImageInput.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.createForm.imageDataUrl = String(reader.result || '');
        document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
      };
      reader.onerror = () => {
        showToast('Could not read image file. Try another photo.');
      };
      reader.readAsDataURL(file);
    });
  }

  const removeImageBtn = rootEl.querySelector('[data-action="remove-create-image"]');
  if (removeImageBtn) {
    removeImageBtn.addEventListener('click', () => {
      state.createForm.imageDataUrl = '';
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  rootEl.querySelectorAll('[data-create-category]').forEach((el) => {
    el.addEventListener('click', () => {
      state.createForm.category = el.getAttribute('data-create-category');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
      if (state.createForm.category === 'Other') {
        document.getElementById('create-custom-category')?.focus();
      }
    });
  });

  const customCatInput = document.getElementById('create-custom-category');
  if (customCatInput) {
    customCatInput.addEventListener('input', (e) => {
      state.createForm.customCategory = e.target.value;
    });
  }

  rootEl.querySelectorAll('[data-create-day]').forEach((el) => {
    el.addEventListener('click', () => {
      const weekOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const day = el.getAttribute('data-create-day');
      const idx = state.createForm.days.indexOf(day);
      if (idx >= 0) state.createForm.days.splice(idx, 1);
      else state.createForm.days.push(day);
      state.createForm.days.sort((a, b) => weekOrder.indexOf(a) - weekOrder.indexOf(b));
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  rootEl.querySelectorAll('[data-create-slot]').forEach((el) => {
    el.addEventListener('click', () => {
      const sl = el.getAttribute('data-create-slot');
      const idx = state.createForm.slots.indexOf(sl);
      if (idx >= 0) state.createForm.slots.splice(idx, 1);
      else state.createForm.slots.push(sl);
      state.createForm.slots.sort();
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const customTimeInput = document.getElementById('custom-start-time');
  if (customTimeInput) {
    customTimeInput.addEventListener('change', (e) => {
      if (e.target.value) state.createForm.customStartTime = e.target.value;
    });
  }

  const addCustomSlotBtn = rootEl.querySelector('[data-action="add-custom-slot"]');
  if (addCustomSlotBtn) {
    addCustomSlotBtn.addEventListener('click', () => {
      const timeVal = (document.getElementById('custom-start-time')?.value || state.createForm.customStartTime || '09:00').trim();
      const [hhStr, mmStr] = timeVal.split(':');
      const hh = Number(hhStr);
      const mm = Number(mmStr || 0);
      if (Number.isNaN(hh) || Number.isNaN(mm)) return;
      const endHh = (hh + 1) % 24;
      const startLabel = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
      const endLabel = `${String(endHh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
      const range = `${startLabel}–${endLabel}`;
      if (!state.createForm.availableSlotOptions.includes(range)) {
        state.createForm.availableSlotOptions.push(range);
        state.createForm.availableSlotOptions.sort();
      }
      if (!state.createForm.slots.includes(range)) {
        state.createForm.slots.push(range);
        state.createForm.slots.sort();
      }
      state.createForm.customStartTime = startLabel;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  rootEl.querySelectorAll('[data-format]').forEach((el) => {
    el.addEventListener('click', () => {
      state.createForm.format = el.getAttribute('data-format');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const nextStepBtn = rootEl.querySelector('[data-action="create-next-step"]');
  if (nextStepBtn) {
    nextStepBtn.addEventListener('click', () => {
      const titleEl = document.getElementById('create-title');
      const descEl = document.getElementById('create-desc');
      const customCatEl = document.getElementById('create-custom-category');

      const title = titleEl?.value.trim() || '';
      const desc = descEl?.value.trim() || '';
      let firstInvalid = null;

      [titleEl, descEl, customCatEl].forEach(clearFieldError);

      if (state.createForm.category === 'Other' && customCatEl && !customCatEl.value.trim()) {
        setFieldError('create-custom-category', 'Enter a custom category name.');
        firstInvalid = firstInvalid || customCatEl;
      }
      if (!title) {
        setFieldError('create-title', 'Enter a clear title for your service.');
        firstInvalid = firstInvalid || titleEl;
      }
      if (!desc) {
        setFieldError('create-desc', 'Describe what students will learn or receive.');
        firstInvalid = firstInvalid || descEl;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      state.createForm.title = title;
      state.createForm.description = desc;
      if (state.createForm.category === 'Other' && customCatEl) {
        state.createForm.customCategory = customCatEl.value.trim();
      }
      state.createForm.step = 2;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const prevStepBtn = rootEl.querySelector('[data-action="create-prev-step"]');
  if (prevStepBtn) {
    prevStepBtn.addEventListener('click', () => {
      const locEl = document.getElementById('create-location');
      if (locEl && locEl.value.trim()) state.createForm.location = locEl.value.trim();
      state.createForm.step = 1;
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  }

  const createForm = document.getElementById('create-form');
  if (createForm) {
    createForm.querySelectorAll('input, textarea').forEach((inp) => {
      inp.addEventListener('input', () => {
        clearFieldError(inp);
        if (inp.id === 'create-title') state.createForm.title = inp.value;
        if (inp.id === 'create-desc') state.createForm.description = inp.value;
      });
    });
    createForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const locEl = document.getElementById('create-location');
      clearFieldError(locEl);

      if (state.createForm.format === 'In person' && locEl && !locEl.value.trim()) {
        setFieldError('create-location', 'Enter a campus meeting location.');
        locEl.focus();
        return;
      }
      if (locEl && locEl.value.trim()) state.createForm.location = locEl.value.trim();

      if (state.editingMyServiceId) {
        const btn = document.getElementById('publish-btn');
        btn.disabled = true;
        btn.textContent = 'Saving…';
        setTimeout(() => {
          const existing = state.myServices.find((x) => x.id === state.editingMyServiceId);
          if (existing) {
            existing.title = state.createForm.title;
            existing.category = state.createForm.category;
            existing.customCategory = state.createForm.customCategory;
            existing.description = state.createForm.description;
            existing.format = state.createForm.format;
            existing.location = state.createForm.format === 'Virtual' ? 'Video call within the app' : state.createForm.location;
            existing.days = [...state.createForm.days];
            existing.slots = [...state.createForm.slots];
            existing.slot = `${state.createForm.days.join(', ')} · ${state.createForm.slots.join(', ')}`;
            existing.imageDataUrl = state.createForm.imageDataUrl;
            if (existing.linkedServiceId) {
              const linked = state.services.find((s) => s.id === existing.linkedServiceId);
              if (linked) {
                linked.title = existing.title;
                linked.format = existing.format;
                linked.location = existing.location;
                linked.description = existing.description;
                linked.imageDataUrl = existing.imageDataUrl;
              }
            }
          }
          state.editingMyServiceId = null;
          showToast('Service updated');
          navigate('my-services');
        }, 300);
      } else {
        navigate('preview-service');
      }
    });
  }

  const confirmPublishBtn = rootEl.querySelector('[data-action="confirm-publish"]');
  if (confirmPublishBtn) {
    confirmPublishBtn.addEventListener('click', () => {
      confirmPublishBtn.disabled = true;
      confirmPublishBtn.textContent = 'Publishing…';
      setTimeout(() => {
        const f = state.createForm;
        const categoryLabel = f.category === 'Other' && f.customCategory ? f.customCategory : f.category;
        const svcId = `svc-${Date.now()}`;
        const formattedSlots = f.days.slice(0, 2).map((d, i) => `${d} · ${f.slots[i % f.slots.length]}`);
        state.services.unshift({
          id: svcId,
          title: f.title,
          category: f.category,
          subject: categoryLabel,
          format: f.format,
          location: f.format === 'Virtual' ? 'Video call inside the app' : f.location,
          provider: state.user.name,
          initials: 'CT',
          avatarColor: '#145AF2',
          rating: null,
          reviews: 0,
          description: f.description,
          slots: formattedSlots,
          visualType: getVisualTypeForCategory(f.category),
          imageDataUrl: f.imageDataUrl,
        });
        state.myServices.unshift({
          id: `my-${Date.now()}`,
          linkedServiceId: svcId,
          title: f.title,
          category: f.category,
          customCategory: f.customCategory,
          description: f.description,
          format: f.format,
          location: f.format === 'Virtual' ? 'Video call within the app' : f.location,
          days: [...f.days],
          slots: [...f.slots],
          slot: `${f.days.join(', ')} · ${f.slots.join(', ')}`,
          imageDataUrl: f.imageDataUrl,
          status: 'Active',
        });
        navigate('published');
      }, 300);
    });
  }

  rootEl.querySelectorAll('[data-accept-req]').forEach((el) => {
    el.addEventListener('click', () => {
      const req = state.incomingRequests.find((r) => r.id === el.getAttribute('data-accept-req'));
      if (req) {
        req.accepted = true;
        if (!state.providingSessions.some((ps) => ps.id === req.id)) {
          state.providingSessions.unshift({
            id: req.id,
            student: req.student,
            detail: req.detail,
          });
        }
      }
      showToast('Request accepted · Added to Activity');
      navigate('accepted');
    });
  });

  rootEl.querySelectorAll('[data-decline-req]').forEach((el) => {
    el.addEventListener('click', () => {
      const req = state.incomingRequests.find((r) => r.id === el.getAttribute('data-decline-req'));
      if (req) req.declined = true;
      showToast('Request declined');
      document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
    });
  });

  const addCustomSkill = () => {
    const input = document.getElementById('custom-skill-input');
    const val = input?.value.trim();
    if (!val) return;
    if (!state.user.shareSkillOptions.some((s) => s.toLowerCase() === val.toLowerCase())) {
      state.user.shareSkillOptions.push(val);
    }
    if (!state.user.shareSkills.some((s) => s.toLowerCase() === val.toLowerCase())) {
      state.user.shareSkills.push(val);
    }
    showToast(`Added "${val}"`);
    document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
  };

  const addSkillBtn = rootEl.querySelector('[data-action="add-custom-skill"]');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', addCustomSkill);
  }

  const customSkillInput = document.getElementById('custom-skill-input');
  if (customSkillInput) {
    customSkillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addCustomSkill();
      }
    });
  }

  const helpForm = document.getElementById('help-form');
  if (helpForm) {
    const msgEl = document.getElementById('help-message');
    if (msgEl) msgEl.addEventListener('input', () => clearFieldError(msgEl));
    helpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = msgEl?.value.trim();
      clearFieldError(msgEl);
      if (!msg) {
        setFieldError('help-message', 'Please describe your question or issue before sending.');
        msgEl?.focus();
        return;
      }
      showToast('Support message sent · We will reply by email');
      navigate('profile');
    });
  }

  const savePrefBtn = rootEl.querySelector('[data-action="save-preferences"]');
  if (savePrefBtn) {
    savePrefBtn.addEventListener('click', () => {
      showToast('Preferences saved');
      goBack('profile');
    });
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.filtersOpen) {
    state.filtersOpen = false;
    render();
    rootEl.querySelector('[data-action="toggle-filters"]')?.focus();
  }
});

document.addEventListener('click', (e) => {
  if (!state.filtersOpen) return;
  const target = e.target;
  if (target instanceof Element && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});

render();
