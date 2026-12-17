/* ==========================================================
   Portfolio Interactive Features — J. Raja Durgeswari
   ========================================================== */

const EMAIL_ADDRESS = 'rajadurgeshwari@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/j-raja-durgeswari-3041b332a';
const GITHUB_URL = 'https://github.com/953624244044-jpg';

const PROJECT_DETAILS = {
  'food-rush': {
    category: 'Social Impact · Web Application',
    title: 'Food Rush — Food Saving Application',
    summary:
      'A web application designed to curb food waste by connecting restaurants offering surplus meals at discounted prices with nearby users.',
    problem:
      'Restaurants frequently end the day with edible surplus food while budget-conscious consumers look for affordable meals nearby.',
    features: [
      'Dynamic restaurant listings with available surplus inventory',
      'Location-based search to discover nearby discounted food deals',
      'Instant meal reservation workflow for customers',
      'Discount tracking and order status visibility',
    ],
    tech: ['Java', 'JSP & JDBC', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
  },
  lifeconnect: {
    category: 'Healthcare · Management System',
    title: 'LIFEConnect — Blood Bank Management System',
    summary:
      'A centralized blood bank management portal connecting voluntary blood donors with patients and hospitals requiring urgent blood units.',
    problem:
      'During emergencies, locating compatible blood donors quickly is difficult without a structured, searchable donor registry.',
    features: [
      'Verified donor registration with blood group and availability details',
      'Patient blood request submission and urgency tracking',
      'Donor-to-patient matching workflow',
      'Dedicated admin management module for inventory and requests',
    ],
    tech: ['Java', 'JSP & JDBC', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
  },
  hostel: {
    category: 'Campus Operations · Portal',
    title: 'Hostel Complaint & Enquiry Management System',
    summary:
      'A full-stack campus operations portal enabling hostel residents to submit complaints, track resolution progress, and view official notices.',
    problem:
      'Manual complaint registers delay maintenance responses and leave students without visibility into issue resolution.',
    features: [
      'Student complaint submission and real-time status tracking',
      'Staff management and task assignment workflows',
      'Centralized hostel announcements board',
      'Admin dashboard for monitoring open and resolved enquiries',
    ],
    tech: ['Java', 'JSP & JDBC', 'SQL / MySQL', 'HTML5', 'CSS3'],
  },
  'student-dashboard': {
    category: 'Zoho Corporation Internship · Full Stack',
    title: 'Student Management System',
    summary:
      'A full-stack web application designed and developed during my Full Stack Web Developer Internship at Zoho Corporation Private Limited to manage student details.',
    problem:
      'Needed a unified, responsive interface backed by a clean relational database schema for managing and retrieving student data reliably.',
    features: [
      'Responsive client interface crafted with HTML, CSS, and JavaScript',
      'Normalized MySQL database schema design',
      'Structured SQL queries for full CRUD operations and data retrieval',
      'Delivered during Jun–Jul 2026 internship (rated Good for performance & conduct)',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'MySQL', 'SQL CRUD'],
  },
};

/* ---------- Theme Management ---------- */
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  showToast(`Switched to ${next} mode`);
}

themeToggle?.addEventListener('click', toggleTheme);

/* ---------- Ambient Cursor Spotlight ---------- */
const spotlight = document.getElementById('bgSpotlight');
window.addEventListener('pointermove', (e) => {
  if (!spotlight) return;
  spotlight.style.setProperty('--mx', `${e.clientX}px`);
  spotlight.style.setProperty('--my', `${e.clientY}px`);
});

/* ---------- Mobile Navigation ---------- */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Toast Feedback ---------- */
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- Copy Email Helpers ---------- */
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL_ADDRESS);
    showToast(`Copied ${EMAIL_ADDRESS}`);
  } catch {
    showToast(`Email: ${EMAIL_ADDRESS}`);
  }
}

document.getElementById('copyEmailHero')?.addEventListener('click', copyEmail);
document.getElementById('copyEmailFooter')?.addEventListener('click', copyEmail);

/* ---------- Project Category Filtering ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

/* ---------- Achievements & Certifications Tabs ---------- */
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.tab;
    tabBtns.forEach((b) => b.classList.remove('active'));
    tabPanels.forEach((p) => p.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(targetId)?.classList.add('active');
  });
});

/* ---------- Project Architecture Modal ---------- */
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

function openProjectModal(projectKey) {
  const data = PROJECT_DETAILS[projectKey];
  if (!data || !projectModal) return;

  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalSummary').textContent = data.summary;
  document.getElementById('modalProblem').textContent = data.problem;

  const featuresList = document.getElementById('modalFeatures');
  featuresList.innerHTML = '';
  data.features.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    featuresList.appendChild(li);
  });

  const techBox = document.getElementById('modalTech');
  techBox.innerHTML = '';
  data.tech.forEach((t) => {
    const span = document.createElement('span');
    span.textContent = t;
    techBox.appendChild(span);
  });

  projectModal.hidden = false;
  modalClose?.focus();
}

function closeProjectModal() {
  if (projectModal) projectModal.hidden = true;
}

document.querySelectorAll('.view-project-btn').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
});

modalClose?.addEventListener('click', closeProjectModal);
projectModal?.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});

/* ---------- Command Palette (Ctrl+K / Cmd+K) ---------- */
const cmdModal = document.getElementById('cmdModal');
const cmdTrigger = document.getElementById('cmdTrigger');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');

const COMMANDS = [
  { label: 'Go to About & Summary', hint: '#about', action: () => jumpTo('#about') },
  { label: 'View Zoho Internship & Education', hint: '#experience', action: () => jumpTo('#experience') },
  { label: 'Explore Featured Projects', hint: '#projects', action: () => jumpTo('#projects') },
  { label: 'Inspect Food Rush Architecture', hint: 'Modal', action: () => openProjectModal('food-rush') },
  { label: 'Inspect LIFEConnect Architecture', hint: 'Modal', action: () => openProjectModal('lifeconnect') },
  { label: 'Inspect Hostel System Architecture', hint: 'Modal', action: () => openProjectModal('hostel') },
  { label: 'Inspect Student Management System Architecture', hint: 'Modal', action: () => openProjectModal('student-dashboard') },
  { label: 'View Skills & Tools', hint: '#skills', action: () => jumpTo('#skills') },
  { label: 'View Achievements & Certifications', hint: '#achievements', action: () => jumpTo('#achievements') },
  { label: 'Preview Resume PDF', hint: 'Modal', action: openResumeModal },
  { label: 'Toggle Dark / Light Theme', hint: 'Theme', action: toggleTheme },
  { label: 'Copy Email Address', hint: EMAIL_ADDRESS, action: copyEmail },
  { label: 'Open GitHub Profile', hint: 'External', action: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer') },
  { label: 'Open LinkedIn Profile', hint: 'External', action: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer') },
];

let selectedCmdIndex = 0;
let filteredCommands = [...COMMANDS];

function jumpTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
}

function renderCommands(query = '') {
  const q = query.trim().toLowerCase();
  filteredCommands = COMMANDS.filter(
    (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
  );
  selectedCmdIndex = 0;

  cmdList.innerHTML = '';
  if (filteredCommands.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'cmd-item';
    empty.textContent = 'No matching commands';
    cmdList.appendChild(empty);
    return;
  }

  filteredCommands.forEach((cmd, idx) => {
    const li = document.createElement('li');
    li.className = 'cmd-item';
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', String(idx === selectedCmdIndex));
    li.innerHTML = `<span>${cmd.label}</span><span class="cmd-hint">${cmd.hint}</span>`;
    li.addEventListener('click', () => {
      closeCmdPalette();
      cmd.action();
    });
    cmdList.appendChild(li);
  });
}

function openCmdPalette() {
  if (!cmdModal) return;
  cmdModal.hidden = false;
  cmdInput.value = '';
  renderCommands('');
  cmdInput.focus();
}

function closeCmdPalette() {
  if (cmdModal) cmdModal.hidden = true;
}

cmdTrigger?.addEventListener('click', openCmdPalette);
cmdModal?.addEventListener('click', (e) => {
  if (e.target === cmdModal) closeCmdPalette();
});

cmdInput?.addEventListener('input', () => renderCommands(cmdInput.value));

cmdInput?.addEventListener('keydown', (e) => {
  const items = cmdList.querySelectorAll('.cmd-item[role="option"]');
  if (!items.length) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    selectedCmdIndex = (selectedCmdIndex + 1) % filteredCommands.length;
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    selectedCmdIndex = (selectedCmdIndex - 1 + filteredCommands.length) % filteredCommands.length;
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const chosen = filteredCommands[selectedCmdIndex];
    if (chosen) {
      closeCmdPalette();
      chosen.action();
    }
    return;
  }

  items.forEach((el, idx) => el.setAttribute('aria-selected', String(idx === selectedCmdIndex)));
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal?.hidden) openCmdPalette();
    else closeCmdPalette();
  } else if (e.key === 'Escape') {
    closeCmdPalette();
    closeProjectModal();
    closeResumeModal();
  }
});

/* ---------- Resume Preview Modal ---------- */
const resumeModal = document.getElementById('resumeModal');
const resumeModalClose = document.getElementById('resumeModalClose');

function openResumeModal() {
  if (!resumeModal) return;
  resumeModal.hidden = false;
  resumeModalClose?.focus();
}

function closeResumeModal() {
  if (resumeModal) resumeModal.hidden = true;
}

document.getElementById('openResumeHero')?.addEventListener('click', openResumeModal);
document.getElementById('openResumeContact')?.addEventListener('click', openResumeModal);
resumeModalClose?.addEventListener('click', closeResumeModal);
resumeModal?.addEventListener('click', (e) => {
  if (e.target === resumeModal) closeResumeModal();
});

/* ---------- Contact Form (Mailto Composer) ---------- */
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const subject = document.getElementById('senderSubject').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  const fullSubject = encodeURIComponent(`[Portfolio] ${subject}`);
  const fullBody = encodeURIComponent(`Hi Raja Durgeswari,\n\n${message}\n\nBest regards,\n${name}`);
  window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${fullSubject}&body=${fullBody}`;
  showToast('Opening your email app...');
});

/* ---------- Scroll Progress & Active Nav ---------- */
const progressBar = document.getElementById('scrollProgress');
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function updateScrollProgress() {
  if (!progressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navItems.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

sections.forEach((sec) => navObserver.observe(sec));

/* ---------- Rotating Focus Ticker ---------- */
const roleTickerEl = document.getElementById('roleTicker');
const ROLE_TOPICS = [
  'Full-Stack Java & MySQL',
  'Responsive Web Interfaces',
  'Zoho Internship Engineering',
  'B.Tech CSBS Innovation',
];
let roleIndex = 0;

if (roleTickerEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    roleTickerEl.classList.add('is-switching');
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % ROLE_TOPICS.length;
      roleTickerEl.textContent = ROLE_TOPICS[roleIndex];
      roleTickerEl.classList.remove('is-switching');
    }, 240);
  }, 3200);
}

/* ---------- Subtle 3D Portrait Card Tilt ---------- */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---------- Scroll Reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- Footer Year ---------- */
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
