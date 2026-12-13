/* ==========================================================================
   PixiCoins — Mobile-First Interactive Prototype
   1 session = 60 min = 1 PixiCoin · Unidirectional rating (receiver only)
   ========================================================================== */

const PIXICOINS_PER_HOUR = 1;
const WELCOME_BONUS = 2;
const STORAGE_KEY = 'pixicoins:v3';
const LEARN_OPTIONS = ['Tutoring', 'Design', 'Coding', 'Campus carpool', 'Baking', 'Languages'];
const SHARE_OPTIONS = ['Tutoring', 'Baking', 'Design', 'Coding', 'Campus carpool', 'Languages'];

const svgIcon = (body, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const ICONS = {
  clock: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  search: svgIcon('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>', 18),
  users: svgIcon('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  gift: svgIcon('<path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>', 14),
  sliders: svgIcon('<line x1="4" y1="6" x2="20" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/>', 18),
  chevronDown: svgIcon('<path d="M6 9l6 6 6-6"/>', 16),
  calendar: svgIcon('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>'),
  video: svgIcon('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>'),
  pin: svgIcon('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  shield: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', 18),
  settings: svgIcon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-2.82-1.17l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.09 14H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.17-2.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.09V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.91 10H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
  star: svgIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'),
  eye: svgIcon('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: svgIcon('<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>'),
  starFilled: '<svg class="rating-star" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><polygon fill="currentColor" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  comment: svgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 14),
};

function getInitials(name) {
  const first = String(name || '').trim().split(/\s+/)[0] || '';
  return first ? first.slice(0, 2).toUpperCase() : '?';
}

function firstName() {
  return String(state.user.name || '').trim().split(/\s+/)[0] || 'there';
}

function nameFromEmail(email) {
  return String(email || '')
    .split('@')[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function renderRating(value, count) {
  if (value === null || value === undefined) return '<span class="t-sm-strong t-accent">New</span>';
  const v = Number(value).toFixed(1);
  const label = `Rated ${v} out of 5${count ? ` from ${count} reviews` : ''}`;
  return `<span class="rating" role="img" aria-label="${label}">${ICONS.starFilled}<span class="rating-value">${v}</span>${
    count ? `<span class="rating-count">${ICONS.comment}${count}</span>` : ''
  }</span>`;
}

function renderPasswordInput(id, placeholder, autocomplete, describedBy = '') {
  return `<div class="pw-field">
      <input class="field-input" id="${id}" type="password" autocomplete="${autocomplete}" placeholder="${placeholder}"${describedBy ? ` aria-describedby="${describedBy}"` : ''} required />
      <button type="button" class="pw-toggle" data-toggle-password="${id}" aria-label="Show password" aria-pressed="false">${ICONS.eye}</button>
    </div>`;
}

const PERSIST_KEYS = ['screen', 'theme', 'contrast', 'lang', 'user', 'services', 'bookings', 'chatByBooking', 'myServices', 'incomingRequests', 'providingSessions', 'reputationReviews', 'savedServiceIds', 'selectedServiceId', 'selectedBookingId'];

function saveState() {
  try {
    const data = {};
    PERSIST_KEYS.forEach((k) => (data[k] = state[k]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {}
}

function loadState() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (data) PERSIST_KEYS.forEach((k) => { if (data[k] !== undefined) state[k] = data[k]; });
  } catch (_) {}
  document.documentElement.setAttribute('data-theme', state.theme);
  document.documentElement.toggleAttribute('data-contrast', !!state.contrast);
}

function getInitialCreateForm() {
  return {
    step: 1,
    category: 'Tutoring',
    customCategory: '',
    imageDataUrl: '',
    title: '',
    description: '',
    format: 'Virtual',
    location: '',
    days: [],
    availableSlotOptions: ['10:00–11:00', '14:00–15:00', '16:00–17:00', '18:00–19:00'],
    slots: [],
    customStartTime: '',
  };
}

const state = {
  screen: 'start',
  history: [],
  theme: 'light',
  contrast: false,
  lang: 'en',
  onboardingStep: 1,
  showTerms: false,
  confirmLogout: false,
  user: {
    name: '',
    email: '',
    program: '',
    balance: WELCOME_BONUS,
    learnTopics: [],
    shareSkillOptions: SHARE_OPTIONS.slice(),
    shareSkills: [],
    bio: '',
  },
  profileTab: null,
  myServicesFilter: 'All',
  bioEditing: false,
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
  selectedProviderName: 'Andrés Martínez',
  showAllCategories: false,
  bookingFormat: null,
  savedServiceIds: [],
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
      provider: 'Andrés Martínez',
      initials: 'AN',
      avatarColor: '#145AF2',
      rating: 4.9,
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
      rating: 4.6,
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
      rating: 4.8,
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
      rating: 4.9,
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
      rating: 4.7,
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
      provider: 'Andrés Martínez',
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
      { from: 'me', text: 'Hi Andrés, can you help me with my integration questions during our session?' },
      { from: 'them', text: 'Of course! Feel free to send your exercises ahead of time. See you at 16:00.' },
    ],
    'bk-2': [
      { from: 'them', text: 'Hi! Everything is ready in Building B kitchen for Thursday.' },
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
  const paneFor = { reputation: 'reviews', settings: 'accessibility', preferences: 'preferences', help: 'help', wallet: 'wallet', rewards: 'rewards' };
  if (paneFor[screen]) {
    state.profileTab = paneFor[screen];
    screen = 'profile';
  } else if (screen === 'profile' && state.screen !== 'profile') {
    state.profileTab = null;
  }
  if (!options.replace && state.screen !== screen) {
    state.history.push(state.screen);
  }
  state.screen = screen;
  render();
  window.scrollTo(0, 0);
  rootEl.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  rootEl.focus({ preventScroll: true });
}

function goBack(fallback = 'services') {
  const prev = state.history.pop();
  navigate(prev || fallback, { replace: true });
}

function toggleContrast() {
  state.contrast = !state.contrast;
  document.documentElement.toggleAttribute('data-contrast', state.contrast);
  saveState();
  render();
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  render();
}

document.querySelectorAll('[data-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.history = [];
    navigate(btn.getAttribute('data-nav'), { replace: true });
  });
});

const PROVIDER_AVATARS = {
  'Sofía Martínez': 'assets/avatar-sofia.jpg',
  'Lucía Fernández': 'assets/avatar-lucia.jpg',
  'Daniel Ríos': 'assets/avatar-daniel.jpg',
  'Valentina Díaz': 'assets/avatar-valentina.jpg',
  'Mateo Silva': 'assets/avatar-mateo.jpg',
};

const COIN_MINI = '<svg class="coin-mini" viewBox="1 1 22 22" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="#FFC21A" stroke="#C78A00" stroke-width="1.5"/><path d="M12 6.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L12 14.7l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#7A4F00"/></svg>';
const pc = (n) => `<span class="pc">${n}${COIN_MINI}<span class="sr-only"> PixiCoin${n === 1 ? '' : 's'}</span></span>`;
const amountHtml = (a) => { const m = /^([+-])(\d+) PC$/.exec(a); return m ? `${m[1]}${pc(m[2])}` : escapeHtml(a); };
const COIN_ICON = '<svg class="coin-svg" width="64" height="48" viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><circle cx="31" cy="11" r="9" fill="#F5A900" stroke="#C78A00" stroke-width="1.5"/><circle cx="31" cy="11" r="6.3" fill="none" stroke="#C78A00" stroke-width="1" stroke-opacity="0.7"/><path transform="translate(31 11) scale(0.37) translate(-24 -24)" d="M24 13.5l3.1 6.4 7 1-5.1 4.9 1.2 7L24 29.5l-6.2 3.3 1.2-7-5.1-4.9 7-1z" fill="#7A4F00"/><circle cx="18" cy="29" r="12" fill="#F5A900" stroke="#C78A00" stroke-width="2"/><circle cx="18" cy="29" r="8.4" fill="none" stroke="#C78A00" stroke-width="1" stroke-opacity="0.7"/><path transform="translate(18 29) scale(0.5) translate(-24 -24)" d="M24 13.5l3.1 6.4 7 1-5.1 4.9 1.2 7L24 29.5l-6.2 3.3 1.2-7-5.1-4.9 7-1z" fill="#7A4F00"/><circle cx="40" cy="30" r="15" fill="#FFC21A" stroke="#C78A00" stroke-width="2.5"/><circle cx="40" cy="30" r="10.5" fill="none" stroke="#C78A00" stroke-width="1" stroke-opacity="0.7"/><path transform="translate(40 30) scale(0.62) translate(-24 -24)" d="M24 13.5l3.1 6.4 7 1-5.1 4.9 1.2 7L24 29.5l-6.2 3.3 1.2-7-5.1-4.9 7-1z" fill="#7A4F00"/></svg>';
const CAMERA_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';

function renderAvatarContent(name, initials) {
  if (state.user && state.user.photo && name === state.user.name) {
    return `<img class="avatar-img" src="${state.user.photo}" alt="" />`;
  }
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
          <text x="32" y="65" fill="var(--color-text)" font-family="Inter, sans-serif" font-size="13">    return hours * 1  # 1 hr = 1 PC</text>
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
          <text x="90" y="73" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="11.5">60 min session · 1 PixiCoin</text>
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
          <text x="90" y="73" fill="var(--color-text-secondary)" font-family="Inter, sans-serif" font-size="11.5">60 min session · 1 PixiCoin</text>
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
        ${renderServiceMedia(svc.imageDataUrl, svc.visualType, svc.title, 140)}
        <div class="service-card-body">
          <p class="eyebrow eyebrow-accent">${escapeHtml(svc.subject)} · ${escapeHtml(svc.format)}${state.savedServiceIds.includes(svc.id) ? ' · Saved' : ''}</p>
          <h2 class="t-body-strong service-card-title">
            <button type="button" class="card-trigger" data-open-service="${svc.id}">${escapeHtml(svc.title)}</button>
          </h2>
          <p class="service-card-desc card-extra">${escapeHtml(svc.description || '')}</p>
          <div class="tag-row card-extra">
            <span class="tag">60 min</span>
            ${svc.format === 'Virtual' ? '' : `<span class="tag">${escapeHtml(svc.location || 'On campus')}</span>`}
            ${Array.isArray(svc.slots) && svc.slots.length ? `<span class="tag tag-accent">Next: ${escapeHtml(svc.slots[0])}</span>` : ''}
          </div>
          <div class="service-card-foot">
            <div class="provider-row">
              ${renderAvatar(svc.provider, getInitials(svc.provider), svc.avatarColor)}
              <div>
                <p class="t-sm-strong">${escapeHtml(svc.provider)}</p>
                ${renderRating(svc.rating, svc.reviews)}
              </div>
            </div>
            <div class="service-meta-right">
              <p class="price">${pc(1)}</p>
              <p class="t-sm">per session</p>
              <button type="button" class="btn btn-primary btn-compact card-extra card-cta" data-open-service="${svc.id}" tabindex="-1" aria-hidden="true">View &amp; book</button>
            </div>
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
  const tabScreens = ['services', 'my-services', 'activity', 'profile', 'profile-details', 'user-profile'];
  const authScreens = ['start', 'login', 'signup', 'onboarding', 'welcome'];
  const showDesktop = !authScreens.includes(state.screen);
  const showMobileTabs = tabScreens.includes(state.screen);

  desktopNavEl.hidden = !showDesktop;
  mobileNavEl.hidden = !showMobileTabs;
  rootEl.classList.toggle('no-bottom-nav', !showMobileTabs);
  rootEl.classList.toggle('narrow-view', ['start', 'login', 'signup', 'onboarding', 'welcome', 'create', 'preview-service', 'published', 'booking', 'booking-confirmed', 'insufficient', 'accepted', 'rate', 'rated'].includes(state.screen));
  rootEl.classList.toggle('medium-view', ['profile', 'settings', 'wallet', 'reputation', 'help', 'profile-details', 'user-profile', 'preferences', 'rewards', 'requests', 'chat', 'session'].includes(state.screen));
  rootEl.classList.toggle('detail-view', state.screen === 'detail');
  rootEl.classList.toggle('auth-view', authScreens.includes(state.screen));
  rootEl.dataset.screen = state.screen;
  document.getElementById('app').classList.toggle('has-rail', showMobileTabs);
  document.getElementById('app').classList.toggle('auth-mode', authScreens.includes(state.screen));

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

function authAsideHtml(variant) {
  if (variant === 'onboarding') {
    return `
      <aside class="auth-aside" aria-hidden="true">
        <p class="eyebrow">Step 2 of 2</p>
        <h2 class="t-display">Make it yours.</h2>
        <p class="t-body t-muted">Your picks tune the services you see first. Change them anytime in My profile.</p>
        <ul class="auth-steps auth-notes">
          <li><span>✓</span><div><p class="t-body-strong">Learn</p><p class="t-sm">Categories you want help with.</p></div></li>
          <li><span>✓</span><div><p class="t-body-strong">Share</p><p class="t-sm">Skills you can offer. Add your own if it is missing.</p></div></li>
        </ul>
      </aside>`;
  }
  return `
      <aside class="auth-aside" aria-hidden="true">
        <p class="eyebrow">Your talent has value</p>
        <h2 class="t-display">Your community awaits.</h2>
        <p class="t-body t-muted">Trade what you know with students from your university.</p>
        <ol class="auth-steps">
          <li><span>01</span><div><p class="t-body-strong">Share your talent</p><p class="t-sm">Offer tutoring, design, coding and more.</p></div></li>
          <li><span>02</span><div><p class="t-body-strong">Learn from your community</p><p class="t-sm">Find help for your courses and projects.</p></div></li>
          <li><span>03</span><div><p class="t-body-strong">Exchange time, not money</p><p class="t-sm">1 hour = 1 PixiCoin.</p></div></li>
        </ol>
      </aside>
  `;
}

document.addEventListener('input', (e) => {
  const id = e.target && e.target.id;
  if (id !== 'create-title' && id !== 'create-desc') return;
  const el = document.querySelector(id === 'create-title' ? '[data-live-title]' : '[data-live-desc]');
  if (el) el.textContent = e.target.value || (id === 'create-title' ? 'Your service title' : 'Your description appears here.');
});

function isDesktopView() {
  return window.matchMedia('(min-width: 900px)').matches;
}

function paneChoiceTiles(list, selected, attr) {
  return list
    .map((t) => {
      const active = selected.includes(t);
      return `<button type="button" class="choice-tile" ${attr}="${escapeHtml(t)}" aria-pressed="${active}"><span>${escapeHtml(t)}</span><span>${active ? '✓' : ''}</span></button>`;
    })
    .join('');
}

function walletHistoryItems() {
  return [
    ...state.bookings.map((bk) => ({
      label: `${bk.status === 'Confirmed' ? 'Reserved' : 'Completed'} · ${bk.title}`,
      meta: `${bk.provider} · ${bk.slot}`,
      amount: '-1 PC',
    })),
    { label: 'Earned · Peer tutoring sessions (4)', meta: 'Completed campus services offered by you', amount: '+4 PC' },
    { label: 'Welcome bonus', meta: 'Verified @university.edu account', amount: '+2 PC' },
  ];
}

const FLOW_STEPS = [["Create your account", ["Tap Get started", "Enter your @university.edu email and a password", "Choose what you want to learn and share", "Receive your 2 welcome PixiCoins"]], ["Book a service", ["Pick a service on Home", "Choose a time slot and format", "Check the cost: 1 PixiCoin", "Tap Confirm booking: your coin is reserved"]], ["Offer a service", ["Open My services and tap Create service", "Upload a photo of your service", "Write the title, category and description", "Choose days, times and format", "Preview it and tap Publish"]], ["Finish and rate", ["Attend your 60-minute session", "Confirm you received the service", "The reserved coin moves to your peer", "Rate the session from 1 to 5 stars"]], ["Use campus rewards", ["Open Profile, then Campus rewards", "Compare each price (1 to 5 PixiCoins)", "Earn more coins by offering services if you need them"]]];
const flowGuideHtml = () => `
  <div class="surface-card"><p class="t-body-strong">Why 1 PixiCoin = 60 minutes?</p><p class="t-sm">Every session lasts a fixed 60 minutes and always costs 1 PixiCoin. Everyone’s hour is worth the same, so there is no bargaining and no math: you give one hour, you get one hour. You start with 2 coins (two free sessions) and earn the rest by helping others.</p></div>
  <h3 class="t-h2">Step by step</h3>
  ${FLOW_STEPS.map(([title, steps]) => `<details class="surface-card flow-guide"><summary class="t-body-strong">${title}</summary><ol>${steps.map((st) => `<li class="t-sm">${st}</li>`).join('')}</ol></details>`).join('')}`;

function slotCalendarHtml(slots, selected) {
  const parsed = slots.map((sl, idx) => ({ sl, idx, day: Number((/(\d+) Nov/.exec(sl) || [])[1]) }));
  if (parsed.some((p) => !p.day)) {
    return `<div class="choice-grid" role="group" aria-label="Change date and time">${parsed.map((p) => `<button type="button" class="choice-tile" data-select-slot="${p.idx}" aria-pressed="${selected === p.idx}"><span>${escapeHtml(p.sl)}</span></button>`).join('')}</div>`;
  }
  const current = (parsed[selected] || parsed[0]).day;
  const head = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => `<span class="cal-head">${d}</span>`).join('');
  const days = Array.from({ length: 30 }, (_, n) => {
    const slot = parsed.find((p) => p.day === n + 1);
    return slot
      ? `<button type="button" class="cal-day is-open" data-select-slot="${slot.idx}" aria-pressed="${current === n + 1}" aria-label="${escapeHtml(slot.sl)}">${n + 1}</button>`
      : `<span class="cal-day">${n + 1}</span>`;
  }).join('');
  const times = parsed.filter((p) => p.day === current);
  return `<div class="slot-calendar" role="group" aria-label="Change date and time">
    <p class="t-sm-strong">November 2026</p>
    <div class="cal-grid">${head}${days}</div>
    <div class="choice-grid">${times.map((p) => `<button type="button" class="choice-tile" data-select-slot="${p.idx}" aria-pressed="${selected === p.idx}"><span>${escapeHtml(p.sl.split('·').pop().trim())}</span></button>`).join('')}</div>
  </div>`;
}

const REQUEST_DETAILS = {
  'req-1': { when: 'Tue 17 Nov · 16:00–17:00', format: 'Virtual · video call', message: 'I need help with integrals before my midterm.' },
  'req-2': { when: 'Wed 18 Nov · 17:00–18:00', format: 'Virtual · video call', message: 'Can we review loops and functions?' },
  'req-3': { when: 'Thu 19 Nov · 14:00–15:00', format: 'In person · Library, 2nd floor', message: 'Feedback on my app screens, please.' },
};
const requestDetailsHtml = (r) => {
  const d = REQUEST_DETAILS[r.id];
  return d ? `<details class="req-details"><summary class="text-link">View details</summary><p class="t-sm">When: ${d.when}</p><p class="t-sm">Duration: 60 min</p><p class="t-sm">Format: ${d.format}</p><p class="t-sm">You earn: ${pc(1)}</p><p class="t-sm">Message: ${d.message}</p></details>` : '';
};

const REWARD_PERKS = [
  { title: 'Campus café', cost: 1, desc: 'Snack voucher' },
  { title: 'Cinema pass', cost: 3, desc: 'Single ticket' },
  { title: 'Music perk', cost: 4, desc: '1-month pass' },
  { title: 'Study tools', cost: 5, desc: 'Digital benefit' },
];

function renderProfilePane() {
  const tab = state.profileTab;
  const tabs = [
    ['preferences', 'Preferences'],
    ['reviews', 'My reviews'],
    ['wallet', 'Wallet'],
    ['rewards', 'Campus rewards'],
    ['accessibility', 'Accessibility'],
    ['help', 'Help and support'],
  ];
  let body = '';
  if (tab === 'preferences') {
    body = `
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong">Categories you want to learn</h3>
        <div class="choice-grid">${paneChoiceTiles(LEARN_OPTIONS, state.user.learnTopics, 'data-toggle-learn')}</div>
      </div>
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong">Skills you can share with campus</h3>
        <div class="choice-grid">${paneChoiceTiles(state.user.shareSkillOptions, state.user.shareSkills, 'data-toggle-share')}</div>
        <div class="custom-slot-row">
          <input type="text" id="custom-skill-input" class="field-input" placeholder="Add another skill (e.g. Photography)" aria-label="Add custom skill" />
          <button type="button" class="btn btn-outline btn-compact" data-action="add-custom-skill">+ Add</button>
        </div>
      </div>
      <div><button type="button" class="btn btn-primary" style="width:auto;padding:0 28px;" data-action="save-preferences">Save preferences</button></div>`;
  } else if (tab === 'reviews') {
    body = `
      <div class="balance-hero">
        <div>
          <p class="balance-hero-sub">${escapeHtml(firstName())} · Your services</p>
          <p class="balance-hero-title">${getAverageReputation()} / 5</p>
          <p class="balance-hero-highlight">★ ${state.reputationReviews.length} ratings from people who booked</p>
        </div>
      </div>
      <div class="field-group pane-list" style="gap:10px;">
        ${state.reputationReviews
          .map(
            (rev) => `
          <div class="surface-card">
            <div class="brand-row"><span class="t-body-strong">${escapeHtml(rev.author)}</span><span class="t-sm t-rating">★★★★★</span></div>
            <p class="t-body">${escapeHtml(rev.quote)}</p>
            <p class="t-sm">${escapeHtml(rev.context)}</p>
          </div>`
          )
          .join('')}
      </div>
      <p class="t-sm">Here you only see the reviews you received. You cannot rate your own services.</p>`;
  } else if (tab === 'wallet') {
    body = `
      <div class="balance-hero">
        <div>
          <p class="balance-hero-sub">Available balance</p>
          <p class="balance-hero-title">${state.user.balance} PixiCoin${state.user.balance === 1 ? '' : 's'}</p>
          <p class="balance-hero-sub">1 hour of service = 1 PixiCoin</p>
        </div>
        <span class="balance-hero-coin" aria-hidden="true">${COIN_ICON}</span>
      </div>
      <h3 class="t-body-strong">Exchange history</h3>
      <div class="field-group pane-list" style="gap:10px;">
        ${walletHistoryItems()
          .map(
            (item) => `
          <div class="surface-card">
            <div class="brand-row"><p class="t-body-strong">${escapeHtml(item.label)}</p><span class="t-sm-strong ${item.amount.startsWith('+') ? 't-accent' : ''}">${amountHtml(item.amount)}</span></div>
            <p class="t-sm">${escapeHtml(item.meta)}</p>
          </div>`
          )
          .join('')}
      </div>`;
  } else if (tab === 'rewards') {
    body = `
      <p class="t-sm">Optional · Use extra PixiCoins here or save them for services. PixiCoins are designed for peer-to-peer campus exchanges.</p>
      <div class="field-group pane-list" style="gap:10px;">
        ${REWARD_PERKS.map((perk) => {
          const diff = perk.cost - state.user.balance;
          return `
          <div class="reward-status-card">
            <div class="brand-row"><p class="t-body-strong">${escapeHtml(perk.title)}</p><span class="t-sm-strong t-accent">${pc(perk.cost)}</span></div>
            <p class="t-sm">${escapeHtml(perk.desc)}</p>
            <p class="t-sm-strong">${diff <= 0 ? 'Available' : `Need ${pc(diff)} more`}</p>
          </div>`;
        }).join('')}
      </div>`;
  } else if (tab === 'accessibility') {
    body = `
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong" id="lang-label">App language</h3>
        <div class="segmented" role="group" aria-labelledby="lang-label">
          <button type="button" class="segmented-btn" lang="en" aria-pressed="${state.lang !== 'es'}" data-set-lang="en"><span class="notranslate">English</span></button>
          <button type="button" class="segmented-btn" lang="es" aria-pressed="${state.lang === 'es'}" data-set-lang="es"><span class="notranslate">Español</span></button>
        </div>
      </div>
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong">Appearance</h3>
        <button type="button" class="list-row" role="switch" aria-checked="${state.theme === 'dark'}" data-action="toggle-theme">
          <div>
            <p class="t-body-strong">Dark mode</p>
            <p class="t-sm">${state.theme === 'light' ? 'Light appearance is active' : 'Dark appearance is active'}</p>
          </div>
          <span class="ui-switch ${state.theme === 'dark' ? 'is-on' : ''}" aria-hidden="true"></span>
        </button>
        <button type="button" class="list-row" role="switch" aria-checked="${!!state.contrast}" data-action="toggle-contrast">
          <div>
            <p class="t-body-strong">High contrast</p>
            <p class="t-sm">${state.contrast ? 'Stronger text and borders are on' : 'Stronger text and borders for easier reading'}</p>
          </div>
          <span class="ui-switch ${state.contrast ? 'is-on' : ''}" aria-hidden="true"></span>
        </button>
      </div>`;
  } else {
    body = `
      <div class="field-group pane-list" style="gap:10px;">
        ${flowGuideHtml()}
        <div class="surface-card"><p class="t-body-strong">How does 1 hour = 1 PixiCoin work?</p><p class="t-sm">Every 60-minute session equals 1 PixiCoin, regardless of the category. You earn ${pc(1)} by offering a service and use ${pc(1)} to book one.</p></div>
        <div class="surface-card"><p class="t-body-strong">When are PixiCoins transferred?</p><p class="t-sm">1 PixiCoin is reserved when you book and transferred only after you confirm you received the service.</p></div>
        <div class="surface-card"><p class="t-body-strong">Who can leave a rating?</p><p class="t-sm">Only the student receiving the service can rate the session, keeping feedback fair and safe.</p></div>
      </div>
      <form id="help-form" class="field-group" style="gap:10px;" novalidate>
        <label class="field-label" for="help-message">Need direct support?</label>
        <textarea class="field-textarea" id="help-message" placeholder="Describe your question or issue with a booking..." required></textarea>
        <div><button type="submit" class="btn btn-primary" style="width:auto;padding:0 28px;">Send message to campus support</button></div>
      </form>`;
  }
  if (!tab) {
    const rows = [
      ['preferences', ICONS.settings, 'Preferences', 'Topics and skills you share'],
      ['reviews', ICONS.star, 'My reviews', 'Your ratings and reviews'],
      ['wallet', ICONS.wallet || ICONS.calendar, 'Wallet', 'Balance and exchange history'],
      ['rewards', ICONS.star, 'Campus rewards', 'Optional campus benefits'],
      ['accessibility', ICONS.users, 'Accessibility', 'Language and appearance'],
      ['help', ICONS.users, 'Help and support', 'We are here to help'],
    ];
    return `
    <section class="profile-pane is-menu" aria-label="Profile sections">
      ${rows
        .map(
          ([k, icon, t, sub]) => `
      <button type="button" class="profile-menu-row" data-profile-tab="${k}">
        <div class="profile-menu-left"><span class="profile-icon-badge" aria-hidden="true">${icon}</span><div><p class="t-body-strong">${t}</p><p class="t-sm">${sub}</p></div></div>
        <span class="chevron" aria-hidden="true">›</span>
      </button>`
        )
        .join('')}
    </section>`;
  }
  const title = tabs.find(([k]) => k === tab)[1];
  return `
    <section class="profile-pane" data-tab="${tab}" aria-label="${title}">
      <div class="pane-head">
        <button type="button" class="icon-btn" data-action="profile-back" aria-label="Back to profile options"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg></button>
        <h2 class="t-h2">${title}</h2>
      </div>
      <div class="pane-body">${body}</div>
    </section>`;
}

const BIO_MAX_WORDS = 8;

function limitWords(text, max = BIO_MAX_WORDS) {
  const words = [...text.matchAll(/\S+/g)];
  if (words.length <= max) return text;
  const last = words[max - 1];
  return text.slice(0, last.index + last[0].length);
}

function countWords(text) {
  return (text.match(/\S+/g) || []).length;
}

function renderBioCard() {
  return `<div class="bio-wrap"><div id="bio-edit" class="bio-bubble" contenteditable="plaintext-only" role="textbox" aria-multiline="true" aria-label="Biography" data-placeholder="Tell us something about you…">${escapeHtml((state.user.bio || '').trim())}</div></div>`;
}

function render() {
  updateNavChrome();
  const s = state.screen;
  let html = '';

  if (s === 'start') {
    html = `
      <aside class="auth-aside auth-aside-photo" aria-hidden="true">${renderStartHeroVisual()}</aside>
      <div class="auth-main">
      <div class="auth-brand">
        <div class="brand-lockup">
          <span class="brand-mark" aria-hidden="true">P</span>
          <span class="brand-name">PixiCoins</span>
        </div>
        <p class="eyebrow">Campus timebank · 1 hour = 1 PixiCoin</p>
      </div>
      <div class="start-hero-mobile">${renderStartHeroVisual()}</div>
      <div class="field-group" style="gap:10px;">
        <h1 class="t-display">Exchange skills with your campus community</h1>
        <p class="t-body t-muted">Offer what you know and request help from verified students.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="signup">Create an account</button>
        <button type="button" class="btn btn-outline" data-go="login">Log in</button>
        <p class="t-sm" style="text-align:center;">Verified with your @university.edu email</p>
      </div>
      </div>
    `;
  } else if (s === 'login') {
    html = `
      ${authAsideHtml()}
      <div class="auth-main">
      <button type="button" class="auth-brand" data-go="start" aria-label="Back to start">
        <span class="brand-lockup">
          <span class="brand-mark" aria-hidden="true">P</span>
          <span class="brand-name">PixiCoins</span>
        </span>
        <span class="eyebrow">Your skills have value</span>
      </button>
      <div class="field-group" style="gap:6px;">
        <h1 class="t-h1">Welcome back</h1>
        <p class="t-body t-muted">Log in to your account to continue.</p>
      </div>
      <form id="login-form" class="field-group" style="gap:16px;" novalidate>
        <div class="field-group">
          <label class="field-label" for="login-email">Email</label>
          <input class="field-input" id="login-email" type="email" autocomplete="email" placeholder="your.name@university.edu" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="login-pass">Password</label>
          ${renderPasswordInput('login-pass', 'Enter your password', 'current-password')}
          <button type="button" class="text-link forgot-link" data-action="forgot-password">Forgot your password?</button>
        </div>
        <button type="submit" class="btn btn-primary">Log in</button>
        <p class="t-sm auth-switch">No account yet? <button type="button" class="text-link" data-go="signup">Create an account</button></p>
      </form>
      </div>
    `;
  } else if (s === 'signup') {
    html = `
      ${authAsideHtml()}
      <div class="auth-main">
      <div class="auth-brand">
        <h1 class="t-h1">Create an account</h1>
        <p class="eyebrow">Your skills have value</p>
      </div>
      <div class="field-group auth-intro" style="gap:6px;">
        <h2 class="t-h2">Your community awaits.</h2>
        <p class="t-body t-muted">Create your account and set your preferences.</p>
      </div>
      <form id="signup-form" class="field-group" style="gap:14px;" novalidate>
        <div class="field-group">
          <label class="field-label" for="signup-name">Full name</label>
          <input class="field-input" id="signup-name" type="text" autocomplete="name" placeholder="What is your name?" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="signup-email">Email</label>
          <input class="field-input" id="signup-email" type="email" autocomplete="email" placeholder="your.name@university.edu" required />
        </div>
        <div class="field-group">
          <label class="field-label" for="signup-pass">Password</label>
          ${renderPasswordInput('signup-pass', 'Create a secure password', 'new-password', 'pw-rules')}
          <ul class="pw-rules" id="pw-rules">
            <li data-rule="length">At least 8 characters</li>
            <li data-rule="letter">One letter</li>
            <li data-rule="number">One number</li>
          </ul>
        </div>
        <button type="submit" class="btn btn-primary">Create an account</button>
        <p class="t-sm">By creating an account, you accept the <button type="button" class="text-link" data-action="toggle-terms" aria-expanded="false" aria-controls="terms-card">terms of use</button>.</p>
        <div class="surface-card" id="terms-card" role="region" aria-label="Terms of use" hidden>
          <p class="t-sm-strong">Campus timebank terms</p>
          <p class="t-sm">Every 1 hour of peer service equals 1 PixiCoin. Accounts are verified with @university.edu and ratings are submitted only by the student receiving the service.</p>
        </div>
        <p class="t-sm auth-switch">Already have an account? <button type="button" class="text-link" data-go="login">Log in</button></p>
      </form>
      </div>
    `;
  } else if (s === 'onboarding') {
    const tile = (t, list, attr) => {
      const active = list.includes(t);
      return `<button type="button" class="choice-tile" ${attr}="${escapeHtml(t)}" aria-pressed="${active}"><span>${escapeHtml(t)}</span><span aria-hidden="true">${active ? '✓' : ''}</span></button>`;
    };
    html = `
      ${authAsideHtml('onboarding')}
      <div class="auth-main">
      <div class="auth-brand">
        <h1 class="t-h1">Your preferences</h1>
        <p class="eyebrow">Initial setup · only when you sign up</p>
      </div>
      <h2 class="t-h2">First, make it yours</h2>
      <div class="field-group" style="gap:6px;">
        <label class="t-body-strong" for="onboarding-bio">Tell us something about you</label>
        <textarea class="profile-bio-input" id="onboarding-bio" rows="1" placeholder="Your studies, what you love to teach or learn…">${escapeHtml((state.user.bio || '').trim())}</textarea>
        <span class="t-sm" id="onboarding-bio-count">${countWords(state.user.bio || '')}/${BIO_MAX_WORDS} words</span>
      </div>
      <div class="field-group" style="gap:10px;">
        <p class="t-body-strong">Which categories interest you to learn?</p>
        <div class="choice-grid">${LEARN_OPTIONS.map((t) => tile(t, state.user.learnTopics, 'data-toggle-learn')).join('')}</div>
      </div>
      <div class="field-group" style="gap:10px;">
        <p class="t-body-strong">What skills can you share with campus?</p>
        <div class="choice-grid">${(state.user.shareSkillOptions || SHARE_OPTIONS).map((t) => tile(t, state.user.shareSkills, 'data-toggle-share')).join('')}</div>
        <div class="custom-slot-row">
          <input type="text" id="custom-skill-input" class="field-input" placeholder="Add another skill (e.g. Photography)" aria-label="Add custom skill" />
          <button type="button" class="btn btn-outline btn-compact" data-action="add-custom-skill">+ Add</button>
        </div>
      </div>
      <div class="accent-card">
        <p class="t-sm-strong t-accent">PixiCoins work for all campus services</p>
        <p class="t-sm">Request or offer anytime — update preferences later in My profile.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="welcome">Save and continue</button>
        <button type="button" class="btn btn-ghost" data-go="welcome">Skip for now</button>
      </div>
      </div>
    `;
  } else if (s === 'welcome') {
    const howRow = (icon, title, sub) => `
      <div class="how-row">
        <span class="profile-icon-badge" aria-hidden="true">${icon}</span>
        <div><p class="t-body-strong">${title}</p><p class="t-sm">${sub}</p></div>
      </div>`;
    html = `
      <aside class="auth-aside auth-aside-photo" aria-hidden="true">${renderStartHeroVisual()}</aside>
      <div class="auth-main">
      <div class="brand-row">
        <div>
          <p class="eyebrow eyebrow-success">Onboarding complete</p>
          <h1 class="t-h1">Welcome, ${escapeHtml(firstName())}</h1>
        </div>
        ${renderAvatar(state.user.name, getInitials(state.user.name), 'var(--color-primary)', 'avatar-lg')}
      </div>
      <div class="hero-card">
        <div class="hero-card-top">
          <span class="hero-card-label">Your starting balance</span>
          <span class="gift-badge">${ICONS.gift} Welcome gift</span>
        </div>
        <p class="hero-card-value"><strong>${state.user.balance}</strong> PixiCoins</p>
        <p class="hero-card-sub">Use your +${WELCOME_BONUS} welcome PixiCoins to book any service right away.</p>
      </div>
      <div class="field-group" style="gap:10px;">
        <h2 class="t-h2">How PixiCoins work</h2>
        ${howRow(ICONS.clock, '1 hour = 1 PixiCoin', 'Same fair time rate across all services')}
        ${howRow(ICONS.search, 'Request help anytime', 'Tutoring, design, coding, baking or carpool')}
        ${howRow(ICONS.users, 'Offer skills to earn more', 'Publish your own services in My services')}
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="services">Claim &amp; go to Services →</button>
        <p class="t-sm" style="text-align:center;">No fees · Update preferences anytime in My profile</p>
      </div>
      </div>
    `;
  } else if (s === 'services') {
    const primaryCategories = ['All', 'Tutoring', 'Design'];
    const extraCategories = ['Coding', 'Carpool', 'Practical'];
    const expanded = state.showAllCategories || extraCategories.includes(state.activeCategory);
    const categories = expanded ? [...primaryCategories, ...extraCategories] : primaryCategories;
    const query = state.searchQuery.trim().toLowerCase();
    const filtered = getFilteredServices();

    const hasActiveFilters = state.minRating !== 'all' || state.formatFilter !== 'All' || state.sortBy !== 'recommended';
    const hasAnyFilter = hasActiveFilters || state.activeCategory !== 'All' || Boolean(query);

    const catCount = (c) => state.services.filter((x) => c === 'All' || x.category === c).length;
    const upcomingList = state.bookings.filter((bk) => bk.status !== 'Completed' && !bk.rated).slice(0, 3);
    const deskOption = (attr, val, label, pressed, count) =>
      `<button type="button" class="desk-option" ${attr}="${val}" aria-pressed="${pressed}"><span>${label}</span>${count === undefined ? '' : `<span class="desk-count">${count}</span>`}</button>`;
    html = `
      <div class="desk-head">
        <div>
          <h1 class="t-h1">Services</h1>
          <p class="eyebrow">Recommended based on your preferences · ${filtered.length} ${filtered.length === 1 ? 'service' : 'services'}</p>
        </div>
      </div>
      <div class="brand-row mobile-greeting">
        <div>
          <h1 class="t-h1">Hi, ${escapeHtml(firstName())}</h1>
          <p class="t-sm">What will you learn today?</p>
        </div>
        <button type="button" class="avatar avatar-lg" style="background:var(--color-primary);" data-go="profile" aria-label="Open profile">${renderAvatarContent(state.user.name, getInitials(state.user.name))}</button>
      </div>
      <button type="button" class="hero-card hero-card-row desktop-hide-balance" data-go="wallet">
        <span class="hero-card-col">
          <span class="hero-card-label">Your available balance</span>
          <span class="hero-card-value"><strong>${state.user.balance}</strong> PixiCoin${state.user.balance === 1 ? '' : 's'}</span>
          <span class="hero-card-sub">Invest in your knowledge.</span>
        </span>
        <span class="balance-hero-coin" aria-hidden="true">${COIN_ICON}</span>
      </button>
      <div class="search-box search-box-lg">
        ${ICONS.search}
        <input id="service-search" type="search" placeholder="Search for tutoring, design, languages..." value="${escapeHtml(state.searchQuery)}" aria-label="Search campus services" />
      </div>
      <div class="filter-bar">
      <div class="chip-row" role="group" aria-label="Filter by category">
        ${categories
          .map((cat) => `<button type="button" class="chip" data-category="${cat}" aria-pressed="${state.activeCategory === cat}">${cat}</button>`)
          .join('')}
        <button type="button" class="chip" data-action="toggle-categories" aria-expanded="${expanded}">${expanded ? 'Less' : 'More'}</button>
      </div>
        <button type="button" class="chip chip-filters ${hasActiveFilters ? 'has-active' : ''}" data-action="toggle-filters" aria-expanded="${state.filtersOpen}">
          ${ICONS.sliders}<span>Filters</span>${hasActiveFilters ? '<span class="filter-dot" aria-hidden="true"></span>' : ''}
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
      <section class="desk-filters" aria-label="Filters">
        <div class="desk-filter-block">
          <h3 class="desk-filter-title">Category</h3>
          ${['All', 'Tutoring', 'Design', 'Coding', 'Carpool', 'Practical'].map((c) => deskOption('data-category', c, c, state.activeCategory === c, catCount(c))).join('')}
        </div>
        <div class="desk-filter-block desk-inline">
          <h3 class="desk-filter-title">Session format</h3>
          ${['All', 'Virtual', 'In person'].map((f) => deskOption('data-filter-format', f, f, state.formatFilter === f)).join('')}
        </div>
        <div class="desk-filter-block desk-inline">
          <h3 class="desk-filter-title">Minimum rating</h3>
          ${[['all', 'Any'], ['4', '★ 4+'], ['5', '★ 5']].map(([v, l]) => deskOption('data-filter-rating', v, l, state.minRating === v)).join('')}
        </div>
        <div class="desk-filter-block desk-inline">
          <h3 class="desk-filter-title">Sort by</h3>
          ${[['recommended', 'Featured'], ['rating', 'Highest rated']].map(([v, l]) => deskOption('data-sort-by', v, l, state.sortBy === v)).join('')}
        </div>
        ${hasAnyFilter ? '<button type="button" class="text-link" data-action="reset-all-services">Reset filters</button>' : ''}
      </section>
      <aside class="desk-rail" aria-label="Your campus summary">
        <div class="rail-card">
          <h3 class="rail-title">Upcoming sessions</h3>
          ${
            upcomingList.length
              ? upcomingList
                  .map(
                    (bk) => `<div class="rail-item"><p class="t-sm-strong">${escapeHtml(bk.title)}</p><p class="t-sm">${escapeHtml(bk.slot)} · ${escapeHtml(bk.provider)}</p></div>`
                  )
                  .join('')
              : '<p class="t-sm">No upcoming sessions yet. Book one from the list.</p>'
          }
        </div>
        <div class="rail-card">
          <h3 class="rail-title">Have a skill to share?</h3>
          <button type="button" class="btn btn-primary btn-compact" data-go="create">Offer a service</button>
        </div>
      </aside>
      <div class="brand-row mobile-foryou">
        <h2 class="t-h2">For you</h2>
        ${hasAnyFilter ? '<button type="button" class="text-link" data-action="reset-all-services">View all</button>' : ''}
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
    const serviceReviews = getServiceReviews(svc);
    const bookBtn = (cls) => `<button type="button" class="btn btn-primary ${cls}" data-action="start-booking" ${hasSlots ? '' : 'disabled'}>Book session</button>`;
    html = `
      ${renderTopHeader('Service details', 'services')}
      <nav class="breadcrumb desk-only" aria-label="Breadcrumb"><button type="button" class="text-link" data-go="services">Services</button><span aria-hidden="true">/</span><span>${escapeHtml(svc.category)}</span><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(svc.title)}</span></nav>
      <div class="detail-layout">
        <div class="detail-main">
          <div class="field-group detail-hero-group" style="gap:12px;">
            <p class="eyebrow eyebrow-accent">${escapeHtml(svc.subject)} / ${escapeHtml(svc.category)}</p>
            <h1 class="t-h1">${escapeHtml(svc.title)}</h1>
            <div class="price-row"><span class="price">${pc(1)}</span><span class="t-sm">per session · 60 min</span></div>
            <button type="button" class="provider-card" data-open-provider="${escapeHtml(svc.provider)}" aria-label="View ${escapeHtml(svc.provider)} profile">
              ${renderAvatar(svc.provider, getInitials(svc.provider), svc.avatarColor, 'avatar-xl')}
              <span class="provider-card-text">
                <span class="t-body-strong">${escapeHtml(svc.provider)}</span>
                <span class="t-sm t-success">Verified tutor</span>
                ${renderRating(svc.rating, svc.reviews)}
              </span>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
            <div class="tag-row">
              <span class="tag">60 minutes</span>
              <span class="tag">${svc.format === 'Virtual' ? 'Virtual · Video call' : `In person · ${escapeHtml(svc.location)}`}</span>
            </div>
          </div>
          <div class="field-group detail-about-group" style="gap:6px;">
            <h2 class="t-h2">About this service</h2>
            <p class="t-body t-muted">${escapeHtml(svc.description)}</p>
          </div>
          <div class="field-group detail-reviews-group" style="gap:10px;">
            <h2 class="t-h2">Reviews</h2>
            ${
              serviceReviews.length
                ? `<div class="detail-reviews-list">${serviceReviews
                    .map((rev) => {
                      const [author, program] = rev.author.split(' · ');
                      return `
                      <div class="review-card">
                        <div class="provider-row">
                          ${renderAvatar(author, getInitials(author), 'var(--color-primary)')}
                          <div><p class="t-sm-strong">${escapeHtml(author)}</p>${program ? `<p class="t-sm">${escapeHtml(program)}</p>` : ''}</div>
                        </div>
                        ${renderRating(rev.stars)}
                        <p class="t-body">“${escapeHtml(rev.text)}”</p>
                      </div>`;
                    })
                    .join('')}</div>`
                : `<div class="surface-card"><p class="t-sm">New listing — no reviews yet. Only the student receiving a session can leave a rating.</p></div>`
            }
          </div>
        </div>
        <aside class="detail-aside">
          ${
            isOwnService
              ? `<div class="accent-card"><p class="t-sm-strong">This is your active listing</p><p class="t-sm">Other students can request your available slots.</p></div>
                 <button type="button" class="btn btn-outline" data-go="my-services">Manage in My services</button>`
              : `<h2 class="t-h2 desk-only">Your request</h2>
                 <p class="t-sm-strong desk-only">1 hour = 1 PixiCoin</p>
                 ${hasSlots ? `<div class="field-group desk-only" style="gap:8px;"><span class="field-label">Available time</span><div class="choice-grid" role="group" aria-label="Available time">${svc.slots
                   .map((sl, idx) => `<button type="button" class="choice-tile" data-select-slot="${idx}" aria-pressed="${state.selectedSlotIndex === idx}"><span>${escapeHtml(sl)}</span><span data-slot-check aria-hidden="true">${state.selectedSlotIndex === idx ? '✓' : ''}</span></button>`)
                   .join('')}</div></div>` : ''}
                 <dl class="req-rows desk-only">
                   <div><dt>Duration</dt><dd>60 min</dd></div>
                   <div><dt>Cost</dt><dd>${pc(1)}</dd></div>
                   <div><dt>Your balance</dt><dd>${pc(state.user.balance)}</dd></div>
                   <div><dt>After booking</dt><dd>${pc(state.user.balance - PIXICOINS_PER_HOUR)}</dd></div>
                 </dl>
                 ${bookBtn('detail-aside-cta')}
                 <p class="t-sm desk-only">Free cancellation up to 24 hours before. Credits move only after you confirm the session.</p>`
          }
        </aside>
      </div>
      ${
        isOwnService
          ? ''
          : `<div class="detail-mobile-bar">
              <div class="detail-mobile-bar-meta"><span class="price">${pc(1)}</span><span class="t-sm">per session · 60 min</span></div>
              ${bookBtn('')}
            </div>`
      }
    `;
  } else if (s === 'booking') {
    const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
    const selectedSlot = svc.slots[state.selectedSlotIndex] || svc.slots[0];
    const format = state.bookingFormat || svc.format;
    const location = format === svc.format ? svc.location : format === 'Virtual' ? 'Video call inside the app' : 'On campus · agree on the spot in chat';
    const remaining = state.user.balance - PIXICOINS_PER_HOUR;
    html = `
      ${renderTopHeader('Booking', 'detail')}
      <div class="field-group" style="gap:4px;">
        <h1 class="t-h1">Confirm booking</h1>
        <p class="t-sm">One step closer to learning something new.</p>
      </div>
      <div class="surface-card" style="gap:14px;">
        <div class="provider-row">
          ${renderAvatar(svc.provider, getInitials(svc.provider), svc.avatarColor, 'avatar-lg')}
          <div>
            <p class="t-body-strong">${escapeHtml(svc.title)}</p>
            <p class="t-sm">with ${escapeHtml(svc.provider)}</p>
          </div>
        </div>
        <hr class="divider" />
        <div class="info-row">
          <span class="info-icon">${ICONS.calendar}</span>
          <span class="info-text"><span class="t-sm">Date and time</span><span class="t-body-strong">${escapeHtml(selectedSlot)}</span></span>
          <button type="button" class="text-link" data-action="toggle-booking-slot" aria-expanded="${state.bookingSlotExpanded}">${state.bookingSlotExpanded ? 'Done' : 'Change'}</button>
        </div>
        ${
          state.bookingSlotExpanded
            ? slotCalendarHtml(svc.slots, state.selectedSlotIndex)
            : ''
        }
        <div class="info-row">
          <span class="info-icon">${format === 'Virtual' ? ICONS.video : ICONS.pin}</span>
          <span class="info-text"><span class="t-sm">Session format</span><span class="t-body-strong">${format === 'Virtual' ? 'Virtual · Video call' : `In person · ${escapeHtml(location)}`}</span></span>
        </div>
      </div>
      <div class="segmented" role="group" aria-label="Session format">
        <button type="button" class="segmented-btn" data-booking-format="Virtual" aria-pressed="${format === 'Virtual'}">Virtual</button>
        <button type="button" class="segmented-btn" data-booking-format="In person" aria-pressed="${format === 'In person'}">In person</button>
      </div>
      <div class="field-group booking-pay" style="gap:10px;">
        <h2 class="t-h2">Payment summary</h2>
        <div class="brand-row">
          <span class="t-body t-muted">${escapeHtml(svc.category)} · 60 minutes</span>
          <span class="t-body-strong">${pc(1)}</span>
        </div>
        <div class="balance-strip"><span>Current balance: ${pc(state.user.balance)}</span><span>${pc(remaining)} remaining</span></div>
        <p class="note-row">${ICONS.shield}<span>Cancel free of charge up to 24 hours before your session. PixiCoins are transferred only after you confirm you received the service.</span></p>
      </div>
      <div class="bottom-cta-dock">
        <button type="button" class="btn btn-primary" data-action="confirm-booking">Confirm booking</button>
        <p class="t-sm" style="text-align:center;">By confirming, you agree to the terms of service.</p>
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
        <p class="t-sm-strong t-accent">1 PixiCoin reserved</p>
        <p class="t-sm">Remaining balance: ${pc(state.user.balance)}. Transferred only after you confirm you received the service.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="activity">View in Activity</button>
        <button type="button" class="btn btn-outline" data-go="services">Explore more services</button>
      </div>
    `;
  } else if (s === 'insufficient') {
    const svc = state.services.find((x) => x.id === state.selectedServiceId) || state.services[0];
    const saved = state.savedServiceIds.includes(svc.id);
    const missing = Math.max(PIXICOINS_PER_HOUR - state.user.balance, 0);
    html = `
      ${renderTopHeader('Booking', 'detail')}
      <div class="field-group" style="gap:8px;">
        <h1 class="t-h1">Not enough PixiCoins</h1>
        <p class="t-body t-muted">You need ${missing} more PixiCoin${missing === 1 ? '' : 's'} to book ${escapeHtml(svc.title)}.</p>
      </div>
      <div class="balance-strip balance-strip-warn"><span>Your balance: ${pc(state.user.balance)}</span><span>Needed: ${pc(1)}</span></div>
      <div class="accent-card">
        <p class="t-sm-strong t-accent">No PixiCoins deducted</p>
        <p class="t-sm">Your request was not sent. Save this service for later, or offer a 1-hour skill to earn 1 PixiCoin.</p>
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="create">Gain PixiCoins</button>
        <button type="button" class="btn btn-outline" data-action="save-service" aria-pressed="${saved}">${saved ? 'Saved for later ✓' : 'Save for later'}</button>
        <button type="button" class="btn btn-ghost" data-go="services">Back to Services</button>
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
              bk.rated ? `★ ${Math.round(bk.ratingGiven || 5)}` : isPast ? '☆ Not rated yet' : pc(1)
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

    const earnings = state.providingSessions.length * PIXICOINS_PER_HOUR;
    const actOpt = (v, label, n) => `<button type="button" class="desk-option" data-activity-filter="${v}" aria-pressed="${state.activityFilter === v}"><span>${label}</span><span class="desk-count">${n}</span></button>`;
    html = `
      <div class="desk-head">
        <div>
          <h1 class="t-h1">Activity</h1>
          <p class="eyebrow">Upcoming bookings and completed sessions</p>
        </div>
      </div>
      <section class="desk-filters" aria-label="Filter activity">
        <div class="desk-filter-block">
          <h3 class="desk-filter-title">Show</h3>
          ${actOpt('All', 'All', state.bookings.length)}${actOpt('Upcoming', 'Upcoming', upcoming.length)}${actOpt('Past', 'Past', past.length)}
        </div>
      </section>
      <aside class="desk-rail" aria-label="Providing">
        <div class="rail-card">
          <h3 class="rail-title">Providing (${state.providingSessions.length})</h3>
          ${
            state.providingSessions.length
              ? state.providingSessions.map((ps) => `<div class="rail-item"><p class="t-sm-strong">${escapeHtml(ps.student)}</p><p class="t-sm">${escapeHtml(ps.detail)}</p><p class="t-sm t-accent">+${pc(1)} when completed</p></div>`).join('') + `<p class="t-sm-strong">Pending earnings: +${pc(earnings)}</p>`
              : '<p class="t-sm">Accepted requests for your services will show here.</p>'
          }
        </div>
      </aside>
      <div class="mobile-greeting-title">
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
            ? `<div class="field-group providing-inline" style="gap:10px;">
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
                           <span class="t-sm-strong t-accent">+${pc(1)}</span>
                         </div>
                         <p class="t-sm">Accepted · You earn 1 PixiCoin when completed.</p>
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
      { from: 'them', text: `Hi ${firstName()}! Looking forward to our ${bk.title} session.` },
    ];
    html = `
      ${renderTopHeader(bk.provider, 'activity')}
      <div class="chat-side">
        <div class="surface-card">
          <p class="t-body-strong">${escapeHtml(bk.title)}</p>
          <p class="t-sm">${escapeHtml(bk.slot)} · ${escapeHtml(bk.format)} · 1 PixiCoin</p>
        </div>
        <button type="button" class="btn btn-primary desk-only" data-open-session="${bk.id}">Go to ${bk.format === 'Virtual' ? 'virtual' : 'in-person'} session</button>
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
        <button type="button" class="btn btn-primary chat-session-mobile" data-open-session="${bk.id}">Go to ${bk.format === 'Virtual' ? 'virtual' : 'in-person'} session</button>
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
               <div class="video-pip" aria-hidden="true">${renderAvatarContent(state.user.name, getInitials(state.user.name))}</div>
             </div>`
          : `<div class="accent-card" style="padding:20px;">
               <h2 class="t-h2">Meet on campus</h2>
               <p class="t-body-strong t-accent">${escapeHtml(bk.location)}</p>
               <p class="t-sm">Show your student ID at the entrance. Basic tools are included.</p>
             </div>`
      }
      <div class="field-group" style="gap:4px;">
        <p class="t-body-strong">60 minutes · 1 PixiCoin reserved</p>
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
                 <p class="t-sm-strong" style="color:var(--color-error);">Cancel this booking and refund 1 PixiCoin?</p>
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
      <div class="rate-info">
      <div class="field-group rate-intro" style="gap:4px;">
        <h1 class="t-h1">How was your service?</h1>
        <p class="t-sm">You can only rate a service you received.</p>
      </div>
      <div class="surface-card">
        <div class="provider-row" style="gap:14px;">
          ${renderAvatar(bk.provider, providerInitials, 'var(--color-primary)', 'avatar-lg')}
          <div>
            <p class="t-body-strong">${escapeHtml(bk.title)}</p>
            <p class="t-sm">Offered by ${escapeHtml(bk.provider)} · ${escapeHtml(bk.format)}</p>
            <p class="t-sm">${escapeHtml(bk.slot)} · 60 min · 1 PixiCoin</p>
          </div>
        </div>
      </div>
      <div class="accent-card rate-note">
        <p class="t-sm-strong">Exchange confirmation</p>
        <p class="t-sm">When you confirm, 1 reserved PixiCoin is transferred to ${escapeHtml(bk.provider)}.</p>
      </div>
      </div>
      <div class="rate-panel">
      <div class="field-group rate-stars" style="gap:10px;margin-top:4px;">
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
      <div class="field-group rate-comment" style="gap:8px;margin-top:4px;">
        <label class="field-label" for="rating-comment">Optional feedback</label>
        <textarea class="field-textarea" id="rating-comment" placeholder="Share how the session helped you...">${escapeHtml(state.ratingComment)}</textarea>
      </div>
      <div class="bottom-cta-dock">
        <button type="button" class="btn btn-primary" data-action="submit-rating" ${state.ratingStars === 0 ? 'disabled' : ''}>Confirm service and submit rating</button>
      </div>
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
        <p class="t-sm">1 PixiCoin has been transferred to ${escapeHtml(bk.provider)} for ${escapeHtml(bk.title)}.</p>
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
      <div class="desk-head">
        <div>
          <h1 class="t-h1">My services</h1>
          <p class="eyebrow">${state.myServices.length} published · Share a skill</p>
        </div>
        <button type="button" class="btn btn-primary btn-compact" data-action="new-service" style="width:auto;">+ New service</button>
      </div>
      <section class="desk-filters" aria-label="Filter my services">
        <div class="desk-filter-block">
          <h3 class="desk-filter-title">Status</h3>
          ${[['All', state.myServices.length], ['Active', state.myServices.filter((m) => m.status === 'Active').length], ['Paused', state.myServices.filter((m) => m.status !== 'Active').length]]
            .map(([v, n]) => `<button type="button" class="desk-option" data-ms-filter="${v}" aria-pressed="${state.myServicesFilter === v}"><span>${v}</span><span class="desk-count">${n}</span></button>`)
            .join('')}
        </div>
        <p class="t-sm">1 hour = 1 PixiCoin per session you give.</p>
      </section>
      <aside class="desk-rail" aria-label="Requests">
        <div class="rail-card">
          <h3 class="rail-title">Incoming requests (${pendingCount})</h3>
          ${
            pendingCount
              ? state.incomingRequests
                  .filter((r) => !r.accepted && !r.declined)
                  .map(
                    (r) => `<div class="rail-item"><p class="t-sm-strong">${escapeHtml(r.student)}</p><p class="t-sm">${escapeHtml(r.detail)}</p>${requestDetailsHtml(r)}<div class="choice-grid"><button type="button" class="btn btn-primary btn-compact" data-accept-req="${r.id}">Accept</button><button type="button" class="btn btn-outline btn-compact" data-decline-req="${r.id}">Decline</button></div></div>`
                  )
                  .join('')
              : '<p class="t-sm">All caught up. New requests will show here.</p>'
          }
        </div>
      </aside>
      <div class="brand-row mobile-greeting">
        <div>
          <h1 class="t-h1">My services</h1>
          <p class="t-sm">Share a skill · 1 hour = 1 PixiCoin</p>
        </div>
        <button type="button" class="btn btn-primary btn-compact" data-action="new-service" style="width:auto;">+ New</button>
      </div>
      <button type="button" class="list-row list-row-accent mobile-foryou" data-go="requests">
        <div>
          <p class="t-body-strong t-accent">Incoming requests (${pendingCount} pending)</p>
          <p class="t-sm">Accept requests and earn 1 PixiCoin per hour</p>
        </div>
        <span class="t-body-strong t-accent" aria-hidden="true">›</span>
      </button>
      <div class="brand-row mobile-foryou">
        <h2 class="t-h2">Your services (${state.myServices.length})</h2>
      </div>
      <div class="services-grid">
        ${
          state.myServices.length
            ? state.myServices
                .filter((m) => state.myServicesFilter === 'All' || (state.myServicesFilter === 'Active') === (m.status === 'Active'))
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
                    <p class="t-sm">1 PixiCoin · 60 min</p>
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
        <p class="t-sm-strong t-accent">You offer · 1 hour = 1 PixiCoin</p>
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
              : `<input class="field-input" id="create-location" type="text" placeholder="e.g. Campus library · Study room 2" value="${escapeHtml(state.createForm.location)}" aria-label="Campus meeting location" />`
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
          <span class="t-sm-strong t-accent">60 min · 1 PixiCoin</span>
        </div>
        <div class="btn-stack">
          <button type="submit" class="btn btn-primary" id="publish-btn" ${
            !state.createForm.days.length || !state.createForm.slots.length ? 'disabled' : ''
          }>${isEditing ? 'Save changes' : 'Preview &amp; Publish service'}</button>
          <button type="button" class="btn btn-outline" data-action="create-prev-step">Back to details</button>
        </div>`
        }
      </form>
      <aside class="create-aside desk-only" aria-label="Live preview">
        <div class="surface-card" style="gap:12px;">
          <h2 class="t-h2">Preview</h2>
          <div class="service-card">
            <div class="service-card-body">
              <p class="eyebrow eyebrow-accent">${escapeHtml(state.createForm.category === 'Other' && state.createForm.customCategory ? state.createForm.customCategory : state.createForm.category || 'Category')} · ${escapeHtml(state.createForm.format || 'Virtual')}</p>
              <h3 class="t-body-strong" data-live-title>${escapeHtml(state.createForm.title || 'Your service title')}</h3>
              <p class="t-sm" data-live-desc>${escapeHtml(state.createForm.description || 'Your description appears here.')}</p>
              <div class="provider-row">${renderAvatar(state.user.name, getInitials(state.user.name), 'var(--color-primary)')}<span class="t-sm-strong">${escapeHtml(state.user.name)}</span><span class="price" style="margin-left:auto;">${pc(1)}</span></div>
            </div>
          </div>
          <p class="t-sm">This is how the community will see your service. Review it before publishing.</p>
        </div>
      </aside>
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
              <p class="t-body-strong">${pc(1)}</p>
              <p class="t-sm">60 min</p>
            </div>
          </div>
          <p class="t-sm">${escapeHtml(f.description || 'No description provided.')}</p>
          <p class="t-sm">${escapeHtml(locationSummary)}</p>
          <p class="t-sm">Available: ${escapeHtml(f.days.join(', '))} · ${escapeHtml(f.slots.join(', '))}</p>
          <div class="provider-row">
            ${renderAvatar(state.user.name, getInitials(state.user.name), 'var(--color-primary)')}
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
        <p class="t-body" style="color:var(--color-text-secondary);">Your service is now live on campus. Students can book it for 1 PixiCoin per hour.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">${escapeHtml(state.createForm.title)}</p>
        <p class="t-sm">${escapeHtml(state.createForm.format)} · 1 PixiCoin / hour</p>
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
                  ${requestDetailsHtml(r)}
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
        <p class="t-body" style="color:var(--color-text-secondary);">Your session is scheduled. You will earn 1 PixiCoin when it completes.</p>
      </div>
      <div class="surface-card">
        <p class="t-body-strong">Session summary</p>
        ${(() => {
          const r = state.incomingRequests.find((x) => x.id === state.lastAcceptedId) || state.incomingRequests[0];
          const d = REQUEST_DETAILS[r.id] || { when: '', format: '' };
          return `<p class="t-sm">Student: ${escapeHtml(r.student)}</p><p class="t-sm">${escapeHtml(r.detail)}</p><p class="t-sm">When: ${d.when}</p><p class="t-sm">Format: ${d.format}</p><p class="t-sm">You earn: ${pc(1)}</p>`;
        })()}
      </div>
      <div class="btn-stack">
        <button type="button" class="btn btn-primary" data-go="my-services">Go to My services</button>
        <button type="button" class="btn btn-outline" data-go="requests">Back to Requests</button>
      </div>
    `;
  } else if (s === 'profile') {
    const reviews = state.reputationReviews;
    const avgRating = reviews.length ? (reviews.reduce((a, r) => a + r.stars, 0) / reviews.length).toFixed(1) : '–';
    html = `
      <div class="desk-head">
        <div>
          <h1 class="t-h1">My profile</h1>
          <p class="eyebrow">Account, reviews and support</p>
        </div>
      </div>
      <h1 class="profile-header-title">My profile</h1>
      <div class="profile-identity-wrap">
        <button type="button" class="profile-identity" data-go="profile-details" style="width:100%;" aria-label="View profile details">
          <span class="profile-avatar-lg" aria-hidden="true">${renderAvatarContent(state.user.name, getInitials(state.user.name))}</span>
          <p class="t-h2" style="font-weight:700;margin:0;">${escapeHtml(state.user.name || 'Your name')}</p>
          <p class="t-sm">${escapeHtml(state.user.email)}</p>
          <p class="t-sm-strong t-accent">View my details ›</p>
        </button>
        <button type="button" class="avatar-edit-badge" data-action="change-photo" aria-label="Change profile photo">${CAMERA_ICON}</button>
        <input type="file" id="profile-photo-input" accept="image/*" hidden />
      </div>
      ${renderBioCard()}
      <div class="profile-stats-card">
        <button type="button" class="profile-stat-btn" data-go="activity">
          <span class="profile-stat-value">${state.bookings.length}</span>
          <span class="t-sm">Sessions</span>
        </button>
        <button type="button" class="profile-stat-btn" data-go="reputation">
          <span class="profile-stat-value">${avgRating}</span>
          <span class="t-sm">Rating</span>
        </button>
        <button type="button" class="profile-stat-btn" data-go="wallet">
          <span class="profile-stat-value is-accent">${state.user.balance}</span>
          <span class="t-sm">PixiCoins</span>
        </button>
      </div>
      ${
        state.confirmLogout
          ? `<div class="surface-card" style="gap:10px;border-color:var(--color-error);" role="alertdialog" aria-label="Confirm log out">
               <p class="t-sm-strong" style="color:var(--color-error);">Log out of PixiCoins?</p>
               <div class="choice-grid">
                 <button type="button" class="btn btn-outline btn-compact" data-action="cancel-logout">Stay signed in</button>
                 <button type="button" class="btn btn-primary btn-compact" style="background:var(--color-error);" data-action="confirm-logout">Yes, log out</button>
               </div>
             </div>`
          : `<button type="button" class="btn btn-danger-outline" data-action="logout">Log out</button>`
      }
      ${renderProfilePane()}
    `;
  } else if (s === 'help') {
    html = `
      ${renderTopHeader('Help and support', 'profile')}
      <div class="field-group" style="gap:4px;">
        <h2 class="t-h1">How can we help?</h2>
        <p class="t-sm">Answers for campus timebank exchanges.</p>
      </div>
      <div class="field-group" style="gap:10px;">
        ${flowGuideHtml()}
        <div class="surface-card">
          <p class="t-body-strong">How does 1 hour = 1 PixiCoin work?</p>
          <p class="t-sm">Every 60-minute session equals 1 PixiCoin, regardless of the category. You earn ${pc(1)} by offering a service and use ${pc(1)} to book one.</p>
        </div>
        <div class="surface-card">
          <p class="t-body-strong">When are PixiCoins transferred?</p>
          <p class="t-sm">1 PixiCoin is reserved when you book and transferred only after you confirm you received the service.</p>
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
    const first = state.services.find((x) => x.provider === state.selectedProviderName) || state.services[0];
    const offered = state.services.filter((x) => x.provider === first.provider);
    const totalReviews = offered.reduce((n, x) => n + (x.reviews || 0), 0);
    const avg = offered.length ? (offered.reduce((n, x) => n + (x.rating || 0), 0) / offered.length).toFixed(1) : '–';
    html = `
      ${renderTopHeader(`${escapeHtml(first.provider.split(' ')[0])}’s profile`, 'detail')}
      <nav class="breadcrumb desk-only" aria-label="Breadcrumb"><button type="button" class="text-link" data-go="services">Services</button><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(first.provider)}</span></nav>
      <aside class="userp-id">
        <span class="profile-avatar-lg" aria-hidden="true">${renderAvatarContent(first.provider, first.initials)}</span>
        <p class="t-h2" style="font-weight:700;margin:0;">${escapeHtml(first.provider)}</p>
        <p class="t-sm t-accent">Verified @university.edu</p>
        <div class="profile-stats-card">
          <div class="profile-stat-btn"><span class="profile-stat-value">${avg}</span><span class="t-sm">Rating</span></div>
          <div class="profile-stat-btn"><span class="profile-stat-value">${totalReviews}</span><span class="t-sm">Reviews</span></div>
          <div class="profile-stat-btn"><span class="profile-stat-value is-accent">${offered.length}</span><span class="t-sm">${offered.length === 1 ? 'Service' : 'Services'}</span></div>
        </div>
      </aside>
      <section class="userp-main">
        <h2 class="t-h2">Services by ${escapeHtml(first.provider.split(' ')[0])}</h2>
        <div class="services-grid userp-list">${renderServiceGridCards(offered)}</div>
      </section>
    `;
  } else if (s === 'wallet') {
    const historyItems = [
      ...state.bookings.map((bk) => ({
        label: `${bk.status === 'Confirmed' ? 'Reserved' : 'Completed'} · ${bk.title}`,
        meta: `${bk.provider} · ${bk.slot}`,
        amount: '-1 PC',
      })),
      {
        label: 'Earned · Peer tutoring sessions (4)',
        meta: 'Completed campus services offered by you',
        amount: '+4 PC',
      },
      {
        label: 'Welcome bonus',
        meta: 'Verified @university.edu account',
        amount: '+2 PC',
      },
    ];
    html = `
      ${renderTopHeader('Wallet', 'profile')}
      <div class="balance-hero">
        <div>
          <p class="balance-hero-sub">Available balance</p>
          <p class="balance-hero-title">${state.user.balance} PixiCoin${state.user.balance === 1 ? '' : 's'}</p>
          <p class="balance-hero-sub">1 hour of service = 1 PixiCoin</p>
        </div>
        <span class="balance-hero-coin" aria-hidden="true">${COIN_ICON}</span>
      </div>
      <h2 class="t-h2">Exchange history</h2>
      <div class="field-group" style="gap:10px;">
        ${historyItems
          .map(
            (item) => `
          <div class="surface-card">
            <div class="brand-row">
              <p class="t-body-strong">${escapeHtml(item.label)}</p>
              <span class="t-sm-strong ${item.amount.startsWith('+') ? 't-accent' : ''}">${amountHtml(item.amount)}</span>
            </div>
            <p class="t-sm">${escapeHtml(item.meta)}</p>
          </div>`
          )
          .join('')}
      </div>
      <button type="button" class="list-row list-row-accent" data-go="rewards">
        <div>
          <p class="t-body-strong t-accent">Campus Rewards</p>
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
          <p class="balance-hero-sub">${escapeHtml(firstName())} · Your services</p>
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
          <p class="t-body-strong t-accent">Campus Rewards</p>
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
    const topics = LEARN_OPTIONS;
    const skills = state.user.shareSkillOptions;
    html = `
      ${renderTopHeader('Preferences', 'settings')}
      <div class="field-group" style="gap:10px;">
        <h3 class="t-body-strong" id="lang-label">App language</h3>
        <div class="segmented" role="group" aria-labelledby="lang-label">
          <button type="button" class="segmented-btn" lang="en" aria-pressed="${state.lang !== 'es'}" data-set-lang="en"><span class="notranslate">English</span></button>
          <button type="button" class="segmented-btn" lang="es" aria-pressed="${state.lang === 'es'}" data-set-lang="es"><span class="notranslate">Español</span></button>
        </div>
      </div>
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
    const perks = REWARD_PERKS;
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
            const statusText = diff <= 0 ? 'Available' : `Need ${pc(diff)} more`;
            return `
              <div class="reward-status-card">
                <div class="brand-row">
                  <p class="t-body-strong">${escapeHtml(perk.title)}</p>
                  <span class="t-sm-strong t-accent">${pc(perk.cost)}</span>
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
  saveState();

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
  rootEl.querySelectorAll('[data-set-lang]').forEach((el) => {
    el.addEventListener('click', () => {
      state.lang = el.getAttribute('data-set-lang');
      render();
      showToast(state.lang === 'es' ? 'Idioma: español' : 'Language: English');
    });
  });
  rootEl.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => navigate(el.getAttribute('data-go')));
  });

  rootEl.querySelectorAll('[data-ms-filter]').forEach((el) => el.addEventListener('click', () => { state.myServicesFilter = el.getAttribute('data-ms-filter'); render(); }));
  rootEl.querySelector('[data-action="profile-back"]')?.addEventListener('click', () => { state.profileTab = null; render(); });
  rootEl.querySelectorAll('[data-profile-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      const tab = el.getAttribute('data-profile-tab');
      state.profileTab = tab;
      render();
    });
  });
  const bioEdit = document.getElementById('bio-edit');
  if (bioEdit) {
    const clean = () => {
      let v = bioEdit.innerText;
      const limited = limitWords(v.replace(/\s*[\r\n]+\s*/g, ' '));
      if (limited !== v) {
        bioEdit.textContent = limited;
        const r = document.createRange();
        r.selectNodeContents(bioEdit);
        r.collapse(false);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
      }
      if (!limited.trim()) bioEdit.textContent = '';
      state.user.bio = limited.trim();
    };
    bioEdit.addEventListener('input', clean);
    bioEdit.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
    bioEdit.addEventListener('paste', (e) => {
      e.preventDefault();
      document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain').replace(/\s*[\r\n]+\s*/g, ' '));
    });
    bioEdit.addEventListener('blur', () => { clean(); saveState(); });
  }

  ['onboarding-bio'].forEach((id) => {
    const bioInput = document.getElementById(id);
    if (!bioInput) return;
    const counter = document.getElementById('onboarding-bio-count');
    const fit = () => { bioInput.style.height = 'auto'; bioInput.style.height = bioInput.scrollHeight + 'px'; };
    fit();
    bioInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
    bioInput.addEventListener('input', () => {
      let v = limitWords(bioInput.value.replace(/\s*[\r\n]+\s*/g, ' '));
      if (v !== bioInput.value) bioInput.value = v;
      if (counter && id === 'onboarding-bio') counter.textContent = `${countWords(v)}/${BIO_MAX_WORDS} words`;
      state.user.bio = v.trim();
      fit();
    });
    bioInput.addEventListener('blur', () => {
      state.user.bio = bioInput.value.trim();
      saveState();
    });
  });

  rootEl.querySelectorAll('[data-back]').forEach((el) => {
    el.addEventListener('click', () => goBack(el.getAttribute('data-back')));
  });

  rootEl.querySelectorAll('[data-action="toggle-contrast"]').forEach((el) => el.addEventListener('click', toggleContrast));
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
      if (!pass) {
        setFieldError('login-pass', 'Enter your password.');
        firstInvalid = firstInvalid || passEl;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      if (!state.user.name || state.user.email.toLowerCase() !== email.toLowerCase()) {
        state.user.name = nameFromEmail(email);
      }
      state.user.email = email;
      navigate('services');
    });
  }

  rootEl.querySelectorAll('[data-action="logout"]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmLogout = true;
      render();
    });
  });

  const cancelLogoutBtn = rootEl.querySelector('[data-action="cancel-logout"]');
  if (cancelLogoutBtn) {
    cancelLogoutBtn.addEventListener('click', () => {
      state.confirmLogout = false;
      render();
    });
  }

  const confirmLogoutBtn = rootEl.querySelector('[data-action="confirm-logout"]');
  if (confirmLogoutBtn) {
    confirmLogoutBtn.addEventListener('click', () => {
      state.confirmLogout = false;
      state.history = [];
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      window.location.reload();
    });
  }

  const toggleTermsBtn = rootEl.querySelector('[data-action="toggle-terms"]');
  if (toggleTermsBtn) {
    toggleTermsBtn.addEventListener('click', () => {
      const card = document.getElementById('terms-card');
      if (card) card.hidden = !card.hidden;
      toggleTermsBtn.setAttribute('aria-expanded', String(card ? !card.hidden : false));
    });
  }

  const obNextBtn = rootEl.querySelector('[data-action="onboarding-next"]');
  if (obNextBtn) {
    obNextBtn.addEventListener('click', () => {
      state.onboardingStep = 2;
      render();
    });
  }

  const obPrevBtn = rootEl.querySelector('[data-action="onboarding-prev"]');
  if (obPrevBtn) {
    obPrevBtn.addEventListener('click', () => {
      state.onboardingStep = 1;
      render();
    });
  }

  ['login-form', 'signup-form'].forEach((id) => {
    const form = document.getElementById(id);
    if (!form) return;
    const submit = form.querySelector('button[type="submit"]');
    const sync = () => { submit.disabled = [...form.querySelectorAll('input[required]')].some((f) => !f.value.trim()); };
    form.addEventListener('input', sync);
    sync();
  });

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
      if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(pass)) {
        setFieldError('signup-pass', 'Use at least 8 characters, including a letter and a number.');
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
      render();
    });
  });

  rootEl.querySelectorAll('[data-toggle-share]').forEach((el) => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-toggle-share');
      const idx = state.user.shareSkills.indexOf(val);
      if (idx >= 0) state.user.shareSkills.splice(idx, 1);
      else state.user.shareSkills.push(val);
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
      render();
    });
  });

  rootEl.querySelectorAll('[data-action="toggle-filters"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filtersOpen = !state.filtersOpen;
      render();
    });
  });

  const resetFiltersBtn = rootEl.querySelector('[data-action="reset-filters"]');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.minRating = 'all';
      state.formatFilter = 'All';
      state.sortBy = 'recommended';
      render();
    });
  }

  rootEl.querySelectorAll('[data-filter-rating]').forEach((el) => {
    el.addEventListener('click', () => {
      state.minRating = el.getAttribute('data-filter-rating');
      render();
    });
  });

  rootEl.querySelectorAll('[data-filter-format]').forEach((el) => {
    el.addEventListener('click', () => {
      state.formatFilter = el.getAttribute('data-filter-format');
      render();
    });
  });

  rootEl.querySelectorAll('[data-sort-by]').forEach((el) => {
    el.addEventListener('click', () => {
      state.sortBy = el.getAttribute('data-sort-by');
      render();
    });
  });

  rootEl.querySelectorAll('[data-action="reset-all-services"]').forEach((resetAllServicesBtn) => {
    resetAllServicesBtn.addEventListener('click', () => {
      state.activeCategory = 'All';
      state.searchQuery = '';
      state.minRating = 'all';
      state.formatFilter = 'All';
      state.sortBy = 'recommended';
      render();
    });
  });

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
      if (el.closest('.slot-calendar')) { render(); return; }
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
      state.bookingFormat = null;
      state.bookingSlotExpanded = false;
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
        format: state.bookingFormat || svc.format,
        slot,
        location:
          !state.bookingFormat || state.bookingFormat === svc.format
            ? svc.location
            : state.bookingFormat === 'Virtual'
            ? 'Video call inside the app'
            : 'On campus · agree on the spot in chat',
        status: 'Confirmed',
        rated: false,
      });
      state.bookingSlotExpanded = false;
      state.bookingFormat = null;
      state.selectedBookingId = newId;
      showToast('Booking confirmed · 1 PixiCoin reserved');
      navigate('booking-confirmed');
    });
  }

  rootEl.querySelectorAll('[data-ask-cancel-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmCancelBookingId = el.getAttribute('data-ask-cancel-booking');
      render();
    });
  });

  rootEl.querySelectorAll('[data-abort-cancel-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmCancelBookingId = null;
      render();
    });
  });

  rootEl.querySelectorAll('[data-confirm-cancel-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-confirm-cancel-booking');
      state.bookings = state.bookings.filter((b) => b.id !== id);
      state.user.balance += PIXICOINS_PER_HOUR;
      state.confirmCancelBookingId = null;
      showToast('Booking cancelled · 1 PixiCoin refunded');
      navigate('activity', { replace: true });
    });
  });

  rootEl.querySelectorAll('[data-activity-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activityFilter = el.getAttribute('data-activity-filter');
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
          { from: 'them', text: `Hi ${firstName()}! Looking forward to our ${bk.title} session.` },
        ];
      }
      state.chatByBooking[state.selectedBookingId].push({ from: 'me', text });
      render();
      document.getElementById('chat-input')?.focus();
    });
  }

  rootEl.querySelectorAll('[data-star]').forEach((el) => {
    el.addEventListener('click', () => {
      state.ratingStars = Number(el.getAttribute('data-star'));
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
      render();
    });
  });

  rootEl.querySelectorAll('[data-ask-delete]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmDeleteId = el.getAttribute('data-ask-delete');
      render();
    });
  });

  rootEl.querySelectorAll('[data-cancel-delete]').forEach((el) => {
    el.addEventListener('click', () => {
      state.confirmDeleteId = null;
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
      render();
    });
  }

  rootEl.querySelectorAll('[data-create-category]').forEach((el) => {
    el.addEventListener('click', () => {
      state.createForm.category = el.getAttribute('data-create-category');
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
      const timeVal = (document.getElementById('custom-start-time')?.value || '').trim();
      if (!timeVal) {
        showToast('Choose a start time first');
        return;
      }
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
      render();
    });
  }

  rootEl.querySelectorAll('[data-format]').forEach((el) => {
    el.addEventListener('click', () => {
      state.createForm.format = el.getAttribute('data-format');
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
      render();
    });
  }

  const prevStepBtn = rootEl.querySelector('[data-action="create-prev-step"]');
  if (prevStepBtn) {
    prevStepBtn.addEventListener('click', () => {
      const locEl = document.getElementById('create-location');
      if (locEl && locEl.value.trim()) state.createForm.location = locEl.value.trim();
      state.createForm.step = 1;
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
        if (inp.id === 'create-location') state.createForm.location = inp.value;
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
      if (!state.createForm.days.length || !state.createForm.slots.length) {
        showToast('Pick at least one day and one time slot');
        return;
      }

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
          initials: getInitials(state.user.name),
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
        state.lastAcceptedId = req.id;
        if (!state.providingSessions.some((ps) => ps.id === req.id)) {
          state.providingSessions.unshift({
            id: req.id,
            student: req.student,
            detail: req.detail,
          });
        }
      }
      showToast('Request accepted · Added to Activity');
      if (state.screen === 'my-services' && isDesktopView()) render();
      else navigate('accepted');
    });
  });

  rootEl.querySelectorAll('[data-decline-req]').forEach((el) => {
    el.addEventListener('click', () => {
      const req = state.incomingRequests.find((r) => r.id === el.getAttribute('data-decline-req'));
      if (req) req.declined = true;
      showToast('Request declined');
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

  const changePhotoBtn = rootEl.querySelector('[data-action="change-photo"]');
  const photoInput = document.getElementById('profile-photo-input');
  if (changePhotoBtn && photoInput) {
    changePhotoBtn.addEventListener('click', () => photoInput.click());
    photoInput.addEventListener('change', () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file (JPG or PNG)');
        photoInput.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image must be 5 MB or smaller');
        photoInput.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          // Downscale to a 256px square (center crop) so it fits in localStorage
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const side = Math.min(img.width, img.height);
          canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
          state.user.photo = canvas.toDataURL('image/jpeg', 0.85);
          showToast('Profile photo updated');
          render();
        };
        img.onerror = () => showToast('Could not read image file. Try another photo.');
        img.src = String(reader.result || '');
      };
      reader.onerror = () => showToast('Could not read image file. Try another photo.');
      reader.readAsDataURL(file);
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
      if (state.screen === 'profile') render();
      else navigate('profile');
    });
  }

  rootEl.querySelectorAll('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.getAttribute('data-toggle-password'));
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(show));
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
    });
  });

  const signupPass = document.getElementById('signup-pass');
  if (signupPass) {
    signupPass.addEventListener('input', () => {
      const v = signupPass.value;
      const rules = { length: v.length >= 8, letter: /[A-Za-z]/.test(v), number: /\d/.test(v) };
      rootEl.querySelectorAll('#pw-rules [data-rule]').forEach((li) => li.classList.toggle('is-met', rules[li.getAttribute('data-rule')]));
    });
  }

  const forgotBtn = rootEl.querySelector('[data-action="forgot-password"]');
  if (forgotBtn) {
    forgotBtn.addEventListener('click', () => {
      const emailEl = document.getElementById('login-email');
      const email = emailEl.value.trim();
      if (!isValidEmail(email)) {
        setFieldError('login-email', 'Enter your email first so we can send you a reset link.');
        emailEl.focus();
        return;
      }
      showToast(`Reset link sent to ${email}`);
    });
  }

  const toggleCategoriesBtn = rootEl.querySelector('[data-action="toggle-categories"]');
  if (toggleCategoriesBtn) {
    toggleCategoriesBtn.addEventListener('click', () => {
      const expanded = toggleCategoriesBtn.getAttribute('aria-expanded') === 'true';
      state.showAllCategories = !expanded;
      if (expanded && !['All', 'Tutoring', 'Design'].includes(state.activeCategory)) state.activeCategory = 'All';
      render();
    });
  }

  const cycleSortBtn = rootEl.querySelector('[data-action="cycle-sort"]');
  if (cycleSortBtn) {
    cycleSortBtn.addEventListener('click', () => {
      state.sortBy = state.sortBy === 'rating' ? 'recommended' : 'rating';
      render();
    });
  }

  rootEl.querySelectorAll('[data-booking-format]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bookingFormat = btn.getAttribute('data-booking-format');
      render();
    });
  });

  const saveServiceBtn = rootEl.querySelector('[data-action="save-service"]');
  if (saveServiceBtn) {
    saveServiceBtn.addEventListener('click', () => {
      const id = state.selectedServiceId;
      const idx = state.savedServiceIds.indexOf(id);
      if (idx >= 0) state.savedServiceIds.splice(idx, 1);
      else state.savedServiceIds.push(id);
      showToast(idx >= 0 ? 'Removed from saved' : 'Saved · you will find it in Services');
      render();
    });
  }

  const savePrefBtn = rootEl.querySelector('[data-action="save-preferences"]');
  if (savePrefBtn) {
    savePrefBtn.addEventListener('click', () => {
      showToast('Preferences saved');
      if (state.screen === 'profile') render();
      else goBack('profile');
    });
  }
}

loadState();
render();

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
  if (target instanceof Element && target.isConnected && !target.closest('.fp-popover') && !target.closest('[data-action="toggle-filters"]')) {
    state.filtersOpen = false;
    render();
  }
});
