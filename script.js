/* ============================================================
   MediVerse Hospital — Global Script
   ============================================================ */

'use strict';

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initPageTransition();
  initScrollProgress();
  initNavbar();
  initTheme();
  initFontSize();

  initScrollAnimations();
  initCounters();
  initFAQ();
  initWhatsApp();
  initChatWidget();
  initToastSystem();
  initLiveDashboard();
  markActiveNavLink();
});

// ============================================================
// PAGE TRANSITION
// ============================================================
function initPageTransition() {
  document.body.classList.add('page-loaded');
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transform = 'translateY(8px)';
      document.body.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      setTimeout(() => { window.location.href = href; }, 300);
    });
  });
}

// ============================================================
// SCROLL PROGRESS
// ============================================================
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(progress, 100)}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ============================================================
// NAVBAR
// ============================================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });

    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      }
    });
  }
}

function markActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPage || href === './' + currentPage)) {
      link.classList.add('active');
    }
  });
}

// ============================================================
// THEME (DARK / LIGHT MODE)
// ============================================================
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('mediverse-theme') || 'light';
  applyTheme(stored);
  if (btn) {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('mediverse-theme', next);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

// ============================================================
// FONT SIZE ADJUSTER
// ============================================================
function initFontSize() {
  const sizes = { 'A': 14, 'A+': 16, 'A++': 18 };
  const stored = localStorage.getItem('mediverse-font-size') || 'A+';
  applyFontSize(stored, sizes);

  document.querySelectorAll('.font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.dataset.size;
      applyFontSize(size, sizes);
      localStorage.setItem('mediverse-font-size', size);
    });
  });
}

function applyFontSize(label, sizes) {
  const px = sizes[label] || 16;
  document.documentElement.style.setProperty('--font-size-base', px + 'px');
  document.querySelectorAll('.font-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.size === label);
  });
}



// ============================================================
// SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// ============================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ============================================================
// ANIMATED COUNTERS
// ============================================================
function initCounters() {
  const counterEls = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = Date.now();
  const update = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(ease * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ============================================================
// FAQ ACCORDION
// ============================================================
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
    question.setAttribute('role', 'button');
    question.setAttribute('tabindex', '0');
    question.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); question.click(); }
    });
  });
}

// ============================================================
// WHATSAPP BUTTON
// ============================================================
function initWhatsApp() {
  const btn = document.getElementById('whatsapp-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const msg = encodeURIComponent('Hello MediVerse! I would like to book an appointment.');
    window.open(`https://wa.me/919999999999?text=${msg}`, '_blank');
  });
}

// ============================================================
// AI CHAT WIDGET
// ============================================================
function initChatWidget() {
  const chatBtn = document.getElementById('chat-fab');
  const widget = document.getElementById('chat-widget');
  const closeBtn = document.getElementById('widget-close');
  const sendBtn = document.getElementById('widget-send');
  const input = document.getElementById('widget-input');
  const messages = document.getElementById('widget-messages');

  if (!chatBtn || !widget) return;

  chatBtn.addEventListener('click', () => {
    widget.classList.toggle('open');
    if (widget.classList.contains('open') && messages && messages.children.length === 0) {
      addWidgetMessage('bot', 'Hi! I\'m MedBot 🤖 your AI health assistant. How can I help you today?');
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', () => widget.classList.remove('open'));

  const sendMessage = () => {
    const text = input ? input.value.trim() : '';
    if (!text) return;
    addWidgetMessage('user', text);
    input.value = '';
    showWidgetTyping();
    setTimeout(() => {
      removeWidgetTyping();
      const reply = getWidgetReply(text);
      addWidgetMessage('bot', reply);
    }, 1500);
  };

  if (sendBtn) sendBtn.addEventListener('click', sendMessage);
  if (input) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') sendMessage();
    });
  }
}

function addWidgetMessage(role, text) {
  const messages = document.getElementById('widget-messages');
  if (!messages) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = `
    <div class="chat-msg-avatar"><i class="fa-solid fa-${role === 'bot' ? 'robot' : 'user'}"></i></div>
    <div class="chat-msg-bubble">${text}</div>
  `;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function showWidgetTyping() {
  const messages = document.getElementById('widget-messages');
  if (!messages) return;
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = 'typing-indicator';
  div.innerHTML = `
    <div class="chat-msg-avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="chat-msg-bubble chat-typing">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function removeWidgetTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}

function getWidgetReply(text) {
  const t = text.toLowerCase();
  if (t.includes('appointment') || t.includes('book')) return 'You can book an appointment by visiting our <a href="appointments.html" style="color:var(--accent)">Appointments page</a>. I can also guide you through the process!';
  if (t.includes('emergency')) return '🚨 For emergencies, call us immediately at <strong>+91-1800-000-0000</strong> or visit our Emergency department.';
  if (t.includes('doctor')) return 'We have 300+ specialist doctors. Visit our <a href="doctors.html" style="color:var(--accent)">Doctors page</a> to find the right specialist for you.';
  if (t.includes('hour') || t.includes('timing') || t.includes('open')) return 'We are open <strong>24/7</strong> for emergencies. OPD timings: Mon–Sat, 8 AM – 8 PM.';
  if (t.includes('insurance')) return 'We accept all major health insurance plans. Please carry your insurance card when visiting.';
  if (t.includes('report') || t.includes('result')) return 'You can access your reports through the <a href="patient-portal.html" style="color:var(--accent)">Patient Portal</a> after logging in.';
  if (t.includes('hi') || t.includes('hello')) return 'Hello there! 👋 How can I assist you today? You can ask me about appointments, doctors, services, or anything health-related!';
  return 'Thank you for your message! For detailed assistance, please call us at <strong>+91-1800-000-0000</strong> or visit our <a href="contact.html" style="color:var(--accent)">Contact page</a>. I\'m here to help with general queries!';
}

// ============================================================
// TOAST NOTIFICATION SYSTEM
// ============================================================
function initToastSystem() {
  window.showToast = (title, msg, type = 'info', duration = 4000) => {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = { success: 'fa-check', error: 'fa-xmark', info: 'fa-circle-info', warning: 'fa-triangle-exclamation' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <div class="toast-icon"><i class="fa-solid ${icons[type] || icons.info}"></i></div>
      <div class="toast-body">
        <div class="toast-title">${title}</div>
        <div class="toast-msg">${msg}</div>
      </div>
      <button class="toast-close" aria-label="Dismiss notification"><i class="fa-solid fa-xmark"></i></button>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 50);
    toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
    setTimeout(() => removeToast(toast), duration);
  };
}

function removeToast(toast) {
  toast.classList.remove('show');
  setTimeout(() => toast?.remove(), 400);
}

// ============================================================
// DOCTOR MODAL SYSTEM
// ============================================================
function openDoctorModal(doctorData) {
  const overlay = document.getElementById('doctor-modal');
  if (!overlay) return;
  const d = doctorData;
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="Doctor Profile: ${d.name}">
      <div class="modal-header">
        <div class="modal-doctor-banner">
          <img src="${d.img}" alt="${d.name}" loading="lazy">
        </div>
        <button class="modal-close" id="modal-close-btn" aria-label="Close modal"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <div class="modal-doctor-info">
          <img class="modal-doctor-avatar" src="${d.img}" alt="${d.name}">
          <div class="modal-doctor-details">
            <h2>${d.name}</h2>
            <div class="specialty">${d.specialty}</div>
            <div class="doctor-meta" style="margin-top:8px">
              <div class="doctor-meta-item"><i class="fa-solid fa-briefcase"></i> ${d.experience} experience</div>
              <div class="doctor-meta-item"><i class="fa-solid fa-star" style="color:#f39c12"></i> ${d.rating} / 5.0</div>
            </div>
          </div>
          <a href="appointments.html" class="btn btn-primary btn-sm"><i class="fa-solid fa-calendar-plus"></i> Book Now</a>
        </div>

        <div class="modal-section-title">About Dr. ${d.name.split(' ').pop()}</div>
        <p class="modal-bio">${d.bio}</p>

        <div class="modal-section-title">Achievements & Qualifications</div>
        <div class="achievements-list">
          ${d.achievements.map(a => `<div class="achievement-item"><i class="fa-solid fa-award"></i> ${a}</div>`).join('')}
        </div>

        <div class="modal-section-title">Weekly Availability</div>
        <div class="availability-grid">
          ${d.availability.map(a => `
            <div class="avail-day ${a.available ? 'available' : 'unavailable'}">
              <span class="day-name">${a.day}</span>
              <span class="day-status">${a.available ? '✓ ' + a.time : '✗ Off'}</span>
            </div>
          `).join('')}
        </div>

        <div class="modal-section-title">Patient Reviews</div>
        <div class="modal-reviews">
          ${d.reviews.map(r => `
            <div class="review-item">
              <div class="review-header">
                <span class="review-name">${r.name}</span>
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                  <span class="review-date">${r.date}</span>
                </div>
              </div>
              <p class="review-text">${r.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  overlay.querySelector('#modal-close-btn').addEventListener('click', closeDoctorModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeDoctorModal();
  });
  document.addEventListener('keydown', handleModalEscape);
}

function closeDoctorModal() {
  const overlay = document.getElementById('doctor-modal');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  document.removeEventListener('keydown', handleModalEscape);
}

function handleModalEscape(e) {
  if (e.key === 'Escape') closeDoctorModal();
}

// ============================================================
// APPOINTMENT SYSTEM
// ============================================================
let appointmentData = {};
let currentStep = 1;

function initAppointmentSystem() {
  const steps = document.querySelectorAll('.booking-step');
  const indicators = document.querySelectorAll('.step-indicator');
  if (!steps.length) return;

  updateStepUI(steps, indicators);

  document.querySelectorAll('[data-next-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        currentStep++;
        updateStepUI(steps, indicators);
        document.querySelector('.booking-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('[data-prev-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentStep--;
      updateStepUI(steps, indicators);
    });
  });

  initCalendar();
  initTimeSlots();

  const confirmBtn = document.getElementById('confirm-appointment');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      collectAppointmentData();
      showConfirmation();
    });
  }
}

function updateStepUI(steps, indicators) {
  steps.forEach((s, i) => {
    s.classList.toggle('active', i + 1 === currentStep);
  });
  indicators.forEach((ind, i) => {
    ind.classList.remove('active', 'done');
    if (i + 1 === currentStep) ind.classList.add('active');
    if (i + 1 < currentStep) ind.classList.add('done');
  });
}

function validateStep(step) {
  if (step === 1) {
    const specialty = document.getElementById('specialty-select')?.value;
    const doctor = document.getElementById('doctor-select')?.value;
    if (!specialty) { showToast('Required', 'Please select a specialty.', 'warning'); return false; }
    if (!doctor) { showToast('Required', 'Please select a doctor.', 'warning'); return false; }
    appointmentData.specialty = specialty;
    appointmentData.doctor = doctor;
  }
  if (step === 2) {
    if (!appointmentData.date) { showToast('Required', 'Please select a date.', 'warning'); return false; }
    if (!appointmentData.time) { showToast('Required', 'Please select a time slot.', 'warning'); return false; }
  }
  if (step === 3) {
    const name = document.getElementById('patient-name')?.value?.trim();
    const phone = document.getElementById('patient-phone')?.value?.trim();
    const email = document.getElementById('patient-email')?.value?.trim();
    if (!name) { showToast('Required', 'Please enter your name.', 'warning'); return false; }
    if (!phone || !/^\+?[\d\s\-]{10,}$/.test(phone)) { showToast('Required', 'Please enter a valid phone number.', 'warning'); return false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Required', 'Please enter a valid email.', 'warning'); return false; }
    appointmentData.name = name;
    appointmentData.phone = phone;
    appointmentData.email = email;
    appointmentData.symptoms = document.getElementById('patient-symptoms')?.value || '';
    updateConfirmSummary();
  }
  return true;
}

function collectAppointmentData() {
  appointmentData.id = generateAppointmentId();
  const existing = JSON.parse(localStorage.getItem('mediverse-appointments') || '[]');
  existing.push({ ...appointmentData, createdAt: new Date().toISOString() });
  localStorage.setItem('mediverse-appointments', JSON.stringify(existing));
}

function generateAppointmentId() {
  return 'MV' + Date.now().toString(36).toUpperCase().slice(-6);
}

function updateConfirmSummary() {
  const el = document.getElementById('confirm-summary');
  if (!el) return;
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
      <div><strong>Specialty:</strong><br><span class="text-accent">${appointmentData.specialty || 'N/A'}</span></div>
      <div><strong>Doctor:</strong><br><span class="text-accent">${appointmentData.doctor || 'N/A'}</span></div>
      <div><strong>Date:</strong><br><span class="text-accent">${appointmentData.date || 'N/A'}</span></div>
      <div><strong>Time:</strong><br><span class="text-accent">${appointmentData.time || 'N/A'}</span></div>
      <div><strong>Patient:</strong><br><span class="text-accent">${appointmentData.name || 'N/A'}</span></div>
      <div><strong>Phone:</strong><br><span class="text-accent">${appointmentData.phone || 'N/A'}</span></div>
    </div>
  `;
}

function showConfirmation() {
  const steps = document.querySelectorAll('.booking-step');
  const indicators = document.querySelectorAll('.step-indicator');
  currentStep = 5;
  steps.forEach(s => s.classList.remove('active'));
  const confStep = document.getElementById('step-confirmation');
  if (confStep) confStep.classList.add('active');
  indicators.forEach(ind => ind.classList.add('done'));

  const idEl = document.getElementById('appointment-id');
  if (idEl) idEl.textContent = appointmentData.id || 'MVXXXXXX';

  generateQRCode();
  showToast('Appointment Confirmed!', 'Your appointment ID: ' + (appointmentData.id || 'N/A'), 'success', 6000);
}

function generateQRCode() {
  const container = document.getElementById('qrcode-container');
  if (!container) return;
  container.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(container, {
      text: JSON.stringify({
        id: appointmentData.id,
        doctor: appointmentData.doctor,
        date: appointmentData.date,
        time: appointmentData.time,
        patient: appointmentData.name
      }),
      width: 180,
      height: 180,
      colorDark: '#0A1628',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }
}

// ============================================================
// CALENDAR
// ============================================================
let calendarCurrentDate = new Date();

function initCalendar() {
  renderCalendar();
  document.getElementById('cal-prev')?.addEventListener('click', () => {
    calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() - 1);
    renderCalendar();
  });
  document.getElementById('cal-next')?.addEventListener('click', () => {
    calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() + 1);
    renderCalendar();
  });
}

function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  const monthLabel = document.getElementById('calendar-month');
  if (!grid) return;

  const year = calendarCurrentDate.getFullYear();
  const month = calendarCurrentDate.getMonth();
  const today = new Date();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  if (monthLabel) monthLabel.textContent = `${months[month]} ${year}`;

  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let html = dayNames.map(d => `<div class="cal-day-name">${d}</div>`).join('');

  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day other-month disabled"></div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isSunday = date.getDay() === 0;
    const isToday = date.toDateString() === today.toDateString();
    const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isSelected = appointmentData.date === dateStr;

    let classes = 'cal-day';
    if (isPast || isSunday) classes += ' disabled';
    if (isToday) classes += ' today';
    if (isSelected) classes += ' selected';

    html += `<div class="${classes}" ${!isPast && !isSunday ? `data-date="${dateStr}" tabindex="0" role="button" aria-label="${dateStr}"` : ''}>${d}</div>`;
  }

  grid.innerHTML = html;

  grid.querySelectorAll('.cal-day[data-date]').forEach(day => {
    day.addEventListener('click', () => {
      grid.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
      day.classList.add('selected');
      appointmentData.date = day.dataset.date;
      const dateLabel = document.getElementById('selected-date-label');
      if (dateLabel) dateLabel.textContent = appointmentData.date;
    });
    day.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); day.click(); }
    });
  });
}

// ============================================================
// TIME SLOTS
// ============================================================
function initTimeSlots() {
  const container = document.getElementById('time-slots');
  if (!container) return;

  const times = ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM','05:00 PM'];
  const bookedSlots = [2, 5, 9];

  container.innerHTML = times.map((t, i) => `
    <div class="time-slot ${bookedSlots.includes(i) ? 'booked' : ''}" 
         ${!bookedSlots.includes(i) ? `data-time="${t}" tabindex="0" role="button" aria-label="Time slot ${t}"` : ''}
         title="${bookedSlots.includes(i) ? 'Already booked' : 'Available'}">
      ${t}
    </div>
  `).join('');

  container.querySelectorAll('.time-slot[data-time]').forEach(slot => {
    slot.addEventListener('click', () => {
      container.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      appointmentData.time = slot.dataset.time;
    });
    slot.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); slot.click(); }
    });
  });
}

// ============================================================
// PATIENT PORTAL
// ============================================================
function initPatientPortal() {
  const loginForm = document.getElementById('portal-login-form');
  const registerForm = document.getElementById('portal-register-form');

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email')?.value;
    const password = document.getElementById('login-password')?.value;
    const users = JSON.parse(localStorage.getItem('mediverse-users') || '[]');
    const user = users.find(u => u.email === email && u.password === hashSimple(password));
    if (user) {
      localStorage.setItem('mediverse-current-user', JSON.stringify(user));
      showPortalDashboard(user);
      showToast('Welcome Back!', `Hello, ${user.name}!`, 'success');
    } else {
      showToast('Login Failed', 'Invalid email or password.', 'error');
    }
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name')?.value;
    const email = document.getElementById('reg-email')?.value;
    const password = document.getElementById('reg-password')?.value;
    const dob = document.getElementById('reg-dob')?.value;
    const users = JSON.parse(localStorage.getItem('mediverse-users') || '[]');
    if (users.find(u => u.email === email)) {
      showToast('Already Registered', 'This email is already registered.', 'warning');
      return;
    }
    const user = { id: 'PAT' + Date.now().toString(36).toUpperCase(), name, email, password: hashSimple(password), dob, joinDate: new Date().toISOString().split('T')[0] };
    users.push(user);
    localStorage.setItem('mediverse-users', JSON.stringify(users));
    localStorage.setItem('mediverse-current-user', JSON.stringify(user));
    showPortalDashboard(user);
    showToast('Account Created!', `Welcome, ${name}! Your patient ID: ${user.id}`, 'success', 6000);
  });

  // Check if already logged in
  const currentUser = JSON.parse(localStorage.getItem('mediverse-current-user') || 'null');
  if (currentUser) showPortalDashboard(currentUser);

  // Portal nav
  document.querySelectorAll('.portal-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.portal-nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const target = item.dataset.tab;
      document.querySelectorAll('.portal-content').forEach(c => c.classList.remove('active'));
      document.getElementById(`portal-${target}`)?.classList.add('active');
    });
  });

  document.getElementById('portal-logout')?.addEventListener('click', () => {
    localStorage.removeItem('mediverse-current-user');
    location.reload();
  });
}

function hashSimple(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(36);
}

function showPortalDashboard(user) {
  const authSection = document.getElementById('portal-auth');
  const dashSection = document.getElementById('portal-dashboard');
  if (authSection) authSection.style.display = 'none';
  if (dashSection) dashSection.style.display = 'block';

  const nameEl = document.getElementById('portal-user-name');
  const idEl = document.getElementById('portal-user-id');
  const avatarEl = document.getElementById('portal-avatar');

  if (nameEl) nameEl.textContent = user.name;
  if (idEl) idEl.textContent = user.id;
  if (avatarEl) avatarEl.textContent = (user.name || 'U')[0].toUpperCase();

  loadPortalAppointments(user);
}

function loadPortalAppointments(user) {
  const container = document.getElementById('portal-appointments-list');
  if (!container) return;
  const appointments = JSON.parse(localStorage.getItem('mediverse-appointments') || '[]');
  const userAppts = appointments.filter(a => a.email === user.email);
  if (!userAppts.length) {
    container.innerHTML = '<p class="text-muted" style="text-align:center;padding:32px">No appointments yet. <a href="appointments.html" class="text-accent">Book one now →</a></p>';
    return;
  }
  container.innerHTML = userAppts.map(a => `
    <div class="card" style="margin-bottom:16px;border-left:4px solid var(--accent)">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div>
          <div style="font-weight:700;color:var(--text-dark)">${a.doctor || 'N/A'}</div>
          <div style="font-size:13px;color:var(--text-muted)">${a.specialty || 'N/A'}</div>
        </div>
        <div>
          <div style="font-weight:600;color:var(--accent)">${a.date || 'N/A'} at ${a.time || 'N/A'}</div>
          <div style="font-size:12px;color:var(--text-muted)">ID: ${a.id || 'N/A'}</div>
        </div>
        <span style="background:rgba(46,204,113,0.1);color:#27ae60;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:600">Confirmed</span>
      </div>
    </div>
  `).join('');
}

// ============================================================
// AI HEALTH PAGE
// ============================================================
const GEMINI_API_KEY = 'AIzaSyDemo_Replace_With_Real_Key';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(prompt) {
  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      }
    })
  });
  if (!response.ok) throw new Error(`API Error: ${response.status}`);
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response received.';
}

function initAIHealthPage() {
  initSymptomChecker();
  initDietPlanner();
  initHealthTips();
  initAIChat();
}

function initSymptomChecker() {
  const form = document.getElementById('symptom-form');
  const result = document.getElementById('symptom-result');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const symptoms = document.getElementById('symptoms-input')?.value?.trim();
    const age = document.getElementById('patient-age')?.value;
    const gender = document.getElementById('patient-gender')?.value;
    if (!symptoms) return;

    result.innerHTML = '<div class="chat-msg bot"><div class="chat-msg-bubble chat-typing"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>';

    const prompt = `You are a medical AI assistant. A patient reports these symptoms: "${symptoms}". Age: ${age || 'unknown'}, Gender: ${gender || 'unknown'}.
    
    Please provide:
    1. Possible conditions (list 3-5, with brief explanations)
    2. Urgency level (Low/Medium/High/Emergency)
    3. Recommended action steps
    4. When to seek immediate care
    
    Important: Always recommend consulting a real doctor. Format your response clearly with headers.`;

    try {
      const response = await callGemini(prompt);
      result.innerHTML = `
        <div style="background:var(--bg-primary);border:1px solid var(--border-light);border-radius:var(--radius-lg);padding:28px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
            <div style="width:44px;height:44px;background:var(--gradient-accent);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px">🤖</div>
            <div>
              <div style="font-weight:700;color:var(--text-dark)">AI Health Analysis</div>
              <div style="font-size:12px;color:var(--text-muted)">Powered by Gemini AI</div>
            </div>
          </div>
          <div style="font-size:14px;line-height:1.8;color:var(--text-mid);white-space:pre-wrap">${response}</div>
          <div style="margin-top:20px;padding:16px;background:rgba(243,156,18,0.08);border:1px solid rgba(243,156,18,0.3);border-radius:var(--radius-md);font-size:13px;color:#b7770d">
            ⚠️ <strong>Disclaimer:</strong> This is an AI-generated assessment for informational purposes only. Always consult a qualified healthcare professional for diagnosis and treatment.
          </div>
        </div>
      `;
    } catch (err) {
      result.innerHTML = `<div style="color:#e74c3c;padding:20px;text-align:center">Unable to connect to AI service. Please try again or <a href="contact.html" style="color:var(--accent)">contact us</a>.</div>`;
    }
  });
}

function initDietPlanner() {
  const form = document.getElementById('diet-form');
  const result = document.getElementById('diet-result');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const condition = document.getElementById('health-condition')?.value;
    const goal = document.getElementById('diet-goal')?.value;
    const restrictions = document.getElementById('dietary-restrictions')?.value;

    result.innerHTML = '<div style="text-align:center;padding:40px"><div class="chat-typing" style="justify-content:center"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div><p style="color:var(--text-muted);margin-top:16px">Generating your personalized diet plan...</p></div>';

    const prompt = `Create a comprehensive 7-day diet plan for someone with the following profile:
    - Health condition: ${condition || 'General health'}
    - Goal: ${goal || 'Balanced nutrition'}
    - Dietary restrictions: ${restrictions || 'None'}
    
    Include:
    - Daily meal plan for all 7 days (Breakfast, Lunch, Snacks, Dinner)
    - Key nutrients to focus on
    - Foods to avoid
    - Hydration tips
    - Sample recipes for 2-3 meals
    
    Make it practical and Indian-friendly where possible.`;

    try {
      const response = await callGemini(prompt);
      result.innerHTML = `
        <div style="background:var(--bg-primary);border:1px solid var(--border-light);border-radius:var(--radius-lg);padding:28px">
          <h3 style="font-family:var(--font-heading);color:var(--text-dark);margin-bottom:20px">🥗 Your Personalized Diet Plan</h3>
          <div style="font-size:14px;line-height:1.8;color:var(--text-mid);white-space:pre-wrap">${response}</div>
        </div>
      `;
    } catch (err) {
      result.innerHTML = `<div style="color:#e74c3c;padding:20px;text-align:center">Unable to generate diet plan. Please try again.</div>`;
    }
  });
}

function initHealthTips() {
  const btn = document.getElementById('generate-tips-btn');
  const result = document.getElementById('tips-result');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const category = document.getElementById('tips-category')?.value || 'general wellness';
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
    btn.disabled = true;

    const prompt = `Generate 10 practical, evidence-based health tips specifically for ${category}. 
    Each tip should be:
    - Actionable and specific
    - Easy to implement in daily life
    - Backed by medical knowledge
    - Including why it's important
    
    Format as a numbered list with bold tip title and explanation.`;

    try {
      const response = await callGemini(prompt);
      if (result) {
        result.innerHTML = `
          <div style="background:var(--bg-primary);border:1px solid var(--border-light);border-radius:var(--radius-lg);padding:28px">
            <h3 style="font-family:var(--font-heading);color:var(--text-dark);margin-bottom:20px">💡 Health Tips: ${category}</h3>
            <div style="font-size:14px;line-height:1.8;color:var(--text-mid);white-space:pre-wrap">${response}</div>
          </div>
        `;
      }
    } catch (err) {
      if (result) result.innerHTML = `<div style="color:#e74c3c;padding:20px;text-align:center">Unable to generate tips. Please try again.</div>`;
    } finally {
      btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Generate Tips';
      btn.disabled = false;
    }
  });
}

function initAIChat() {
  const sendBtn = document.getElementById('ai-chat-send');
  const input = document.getElementById('ai-chat-input');
  const messages = document.getElementById('ai-chat-messages');
  if (!sendBtn || !input || !messages) return;

  const send = async () => {
    const text = input.value.trim();
    if (!text) return;
    addChatMessage(messages, 'user', text);
    input.value = '';

    const typingId = addTypingIndicator(messages);

    const prompt = `You are a helpful medical AI assistant for MediVerse Hospital. Answer this health question concisely and professionally: "${text}". If it's an emergency, always recommend calling emergency services. Keep the answer under 150 words.`;

    try {
      const response = await callGemini(prompt);
      removeTypingIndicator(typingId, messages);
      addChatMessage(messages, 'bot', response);
    } catch (err) {
      removeTypingIndicator(typingId, messages);
      addChatMessage(messages, 'bot', 'I\'m having trouble connecting to the AI service. Please try again or call us at +91-1800-000-0000.');
    }
  };

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
}

function addChatMessage(container, role, text) {
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = `
    <div class="chat-msg-avatar"><i class="fa-solid fa-${role === 'bot' ? 'robot' : 'user'}"></i></div>
    <div class="chat-msg-bubble">${text}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addTypingIndicator(container) {
  const id = 'typing-' + Date.now();
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = id;
  div.innerHTML = `
    <div class="chat-msg-avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="chat-msg-bubble chat-typing">
      <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
    </div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}

function removeTypingIndicator(id, container) {
  document.getElementById(id)?.remove();
}

// ============================================================
// OPD QUEUE SYSTEM
// ============================================================
function initOPDQueue() {
  const queueData = { current: 42, waiting: 8, dept: 'Cardiology OPD' };
  const numEl = document.getElementById('current-queue');
  const waitEl = document.getElementById('wait-count');
  const deptEl = document.getElementById('queue-dept');

  if (numEl) numEl.textContent = queueData.current;
  if (waitEl) waitEl.textContent = queueData.waiting;
  if (deptEl) deptEl.textContent = queueData.dept;

  document.getElementById('get-token-btn')?.addEventListener('click', () => {
    const token = queueData.current + queueData.waiting + 1;
    queueData.waiting++;
    if (waitEl) waitEl.textContent = queueData.waiting;
    showToast('Token Generated!', `Your token number: #${token}. Estimated wait: ${queueData.waiting * 7} minutes.`, 'success', 6000);
  });
}

// ============================================================
// MENTAL HEALTH TRACKER
// ============================================================
function initMentalHealthTracker() {
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const mood = btn.dataset.mood;
      saveMoodEntry(mood);
      showToast('Mood Logged', `Your mood "${mood}" has been recorded.`, 'success');
    });
  });

  loadMoodHistory();
}

function saveMoodEntry(mood) {
  const entries = JSON.parse(localStorage.getItem('mediverse-mood') || '[]');
  entries.push({ mood, date: new Date().toISOString() });
  if (entries.length > 30) entries.shift();
  localStorage.setItem('mediverse-mood', JSON.stringify(entries));
}

function loadMoodHistory() {
  const container = document.getElementById('mood-history');
  if (!container) return;
  const entries = JSON.parse(localStorage.getItem('mediverse-mood') || '[]');
  if (!entries.length) {
    container.innerHTML = '<p class="text-muted" style="text-align:center;padding:24px">No mood entries yet. Log your first mood above!</p>';
    return;
  }
  const recent = entries.slice(-7).reverse();
  container.innerHTML = recent.map(e => `
    <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--bg-primary);border-radius:var(--radius-md);border:1px solid var(--border-light)">
      <span style="font-size:24px">${getMoodEmoji(e.mood)}</span>
      <div>
        <div style="font-weight:600;color:var(--text-dark)">${e.mood}</div>
        <div style="font-size:12px;color:var(--text-muted)">${new Date(e.date).toLocaleString()}</div>
      </div>
    </div>
  `).join('');
}

function getMoodEmoji(mood) {
  const map = { 'Excellent': '😄', 'Good': '🙂', 'Okay': '😐', 'Low': '😟', 'Terrible': '😢' };
  return map[mood] || '😐';
}

// ============================================================
// CHARTS
// ============================================================
function initCharts() {
  initVisitorChart();
  initDeptChart();
  initHealthChart();
}

function initVisitorChart() {
  const ctx = document.getElementById('visitor-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets: [{
        label: 'Patient Visits',
        data: [4200,3800,5100,4600,5800,6200,5900,6800,7100,6500,7800,8200],
        borderColor: '#00D4C8',
        backgroundColor: 'rgba(0,212,200,0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#00D4C8',
        pointRadius: 5,
        pointHoverRadius: 8,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: 'rgba(0,212,200,0.08)' }, ticks: { color: '#6b7a99' } },
        x: { grid: { display: false }, ticks: { color: '#6b7a99' } }
      }
    }
  });
}

function initDeptChart() {
  const ctx = document.getElementById('dept-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Cardiology','Orthopedics','Neurology','Oncology','Pediatrics','Others'],
      datasets: [{
        data: [28,22,17,15,12,6],
        backgroundColor: ['#00D4C8','#0f8aed','#8b5cf6','#f59e0b','#10b981','#6b7a99'],
        borderWidth: 0,
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#6b7a99', padding: 16, font: { size: 12 } } }
      }
    }
  });
}

function initHealthChart() {
  const ctx = document.getElementById('health-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
      datasets: [{
        label: 'Steps',
        data: [7500,8200,6800,9100,7800,10200],
        backgroundColor: 'rgba(0,212,200,0.6)',
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: 'rgba(0,212,200,0.06)' }, ticks: { color: '#6b7a99' } },
        x: { grid: { display: false }, ticks: { color: '#6b7a99' } }
      }
    }
  });
}

// ============================================================
// BLOG SEARCH
// ============================================================
function initBlogSearch() {
  const searchInput = document.getElementById('blog-search');
  if (!searchInput) return;
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(card => {
      const title = card.querySelector('.blog-title')?.textContent.toLowerCase() || '';
      const excerpt = card.querySelector('.blog-excerpt')?.textContent.toLowerCase() || '';
      card.style.display = title.includes(query) || excerpt.includes(query) ? '' : 'none';
    });
  });
}

// ============================================================
// DOCTOR FILTER
// ============================================================
function initDoctorFilter() {
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      filterDoctors(filter);
    });
  });

  const search = document.getElementById('doctor-search');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase();
      document.querySelectorAll('.doctor-card').forEach(card => {
        const name = card.querySelector('.doctor-name')?.textContent.toLowerCase() || '';
        const spec = card.querySelector('.doctor-specialty')?.textContent.toLowerCase() || '';
        card.closest('.doctor-card-wrap')?.style?.setProperty('display', name.includes(q) || spec.includes(q) ? '' : 'none');
      });
    });
  }
}

function filterDoctors(filter) {
  document.querySelectorAll('.doctor-card').forEach(card => {
    const spec = card.dataset.specialty || '';
    const wrap = card.closest('[data-specialty]') || card;
    const show = filter === 'all' || spec.toLowerCase().includes(filter.toLowerCase());
    wrap.style.display = show ? '' : 'none';
  });
}

// ============================================================
// PHARMACY & BLOOD BANK
// ============================================================
function initPharmacy() {
  const tabLinks = document.querySelectorAll('.tab-link');
  tabLinks.forEach(link => {
    link.addEventListener('click', () => {
      tabLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      document.getElementById(`tab-${link.dataset.tab}`)?.classList.add('active');
    });
  });
}

// ============================================================
// GLOSSARY
// ============================================================
function initGlossary() {
  document.querySelectorAll('.alpha-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.alpha-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const letter = btn.dataset.letter;
      document.querySelectorAll('.glossary-item').forEach(item => {
        const term = item.querySelector('.glossary-term')?.textContent || '';
        item.style.display = letter === 'all' || term.toUpperCase().startsWith(letter) ? '' : 'none';
      });
    });
  });
}

// ============================================================
// CONTACT FORM
// ============================================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...'; btn.disabled = true; }
    setTimeout(() => {
      showToast('Message Sent!', 'We\'ll get back to you within 24 hours.', 'success');
      form.reset();
      if (btn) { btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message'; btn.disabled = false; }
    }, 1500);
  });
}

// ============================================================
// MAP (LEAFLET)
// ============================================================
function initMap() {
  const mapEl = document.getElementById('hospital-map');
  if (!mapEl || typeof L === 'undefined') return;
  const map = L.map('hospital-map').setView([28.6139, 77.2090], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  const icon = L.divIcon({
    className: 'custom-marker',
    html: '<div style="background:#00D4C8;width:40px;height:40px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 4px 16px rgba(0,0,0,0.3)"><span style="transform:rotate(45deg);font-size:18px">🏥</span></div>',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  L.marker([28.6139, 77.2090], { icon })
    .addTo(map)
    .bindPopup('<strong>MediVerse Hospital</strong><br>New Delhi, India<br>📞 +91-1800-000-0000')
    .openPopup();
}

// ============================================================
// DOWNLOAD APPOINTMENT CARD
// ============================================================
function downloadAppointmentCard() {
  if (typeof jsPDF === 'undefined') {
    showToast('PDF Library', 'PDF library not loaded.', 'error');
    return;
  }
  const { jsPDF: PDF } = window.jspdf;
  const doc = new PDF({ orientation: 'landscape', unit: 'mm', format: 'a5' });

  doc.setFillColor(10, 22, 40);
  doc.rect(0, 0, 210, 148, 'F');

  doc.setTextColor(0, 212, 200);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('MediVerse Hospital', 20, 30);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text('APPOINTMENT CONFIRMATION', 20, 42);

  doc.setDrawColor(0, 212, 200);
  doc.setLineWidth(0.5);
  doc.line(20, 48, 190, 48);

  const data = [
    ['Appointment ID', appointmentData.id || 'N/A'],
    ['Patient Name', appointmentData.name || 'N/A'],
    ['Doctor', appointmentData.doctor || 'N/A'],
    ['Specialty', appointmentData.specialty || 'N/A'],
    ['Date', appointmentData.date || 'N/A'],
    ['Time', appointmentData.time || 'N/A'],
    ['Contact', appointmentData.phone || 'N/A'],
  ];

  let y = 60;
  data.forEach(([label, value]) => {
    doc.setTextColor(0, 212, 200);
    doc.setFontSize(9);
    doc.text(label + ':', 20, y);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(value, 80, y);
    y += 12;
  });

  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text('Please arrive 15 minutes before your scheduled appointment.', 20, 138);
  doc.text('Emergency: +91-1800-000-0000', 140, 138);

  doc.save(`MediVerse-Appointment-${appointmentData.id || 'card'}.pdf`);
}

// ============================================================
// LIVE DASHBOARD (SIMULATED TELEMETRY)
// ============================================================
function initLiveDashboard() {
  const icuCount = document.getElementById('icu-count');
  const icuBar = document.getElementById('icu-bar');
  const ventCount = document.getElementById('vent-count');
  const ventBar = document.getElementById('vent-bar');
  const bloodO = document.getElementById('blood-o-count');
  const bloodAB = document.getElementById('blood-ab-count');
  
  if (!icuCount) return;

  // Flash highlight effect
  const flash = (el) => {
    el.style.color = 'var(--accent)';
    setTimeout(() => el.style.color = 'var(--text-dark)', 800);
  };
  const flashCard = (elId) => {
    const card = document.getElementById(elId);
    if (!card) return;
    card.style.background = 'rgba(0, 212, 200, 0.1)';
    setTimeout(() => card.style.background = 'transparent', 800);
  };

  // Simulate ICU Bed changes every 4-8 seconds
  setInterval(() => {
    let current = parseInt(icuCount.textContent);
    let change = Math.random() > 0.5 ? 1 : -1;
    let next = current + change;
    if (next < 5) next = 5; if (next > 25) next = 25;
    icuCount.textContent = next;
    
    // Update bar (assuming 150 total, but we scale it to look dramatic)
    icuBar.style.width = Math.min(100, (150 - next) / 1.5) + '%';
    flash(icuCount);
    const timeEl = document.getElementById('icu-time');
    if (timeEl) timeEl.textContent = new Date().toLocaleTimeString();
  }, Math.random() * 4000 + 4000);

  // Simulate Ventilator changes every 5-10 seconds
  setInterval(() => {
    let current = parseInt(ventCount.textContent);
    let change = Math.random() > 0.5 ? 1 : -1;
    let next = current + change;
    if (next < 30) next = 30; if (next > 60) next = 60;
    ventCount.textContent = next;
    ventBar.style.width = Math.min(100, (80 - next) / 0.8) + '%';
    flash(ventCount);
  }, Math.random() * 5000 + 5000);

  // Simulate Blood Bank changes every 8-15 seconds
  setInterval(() => {
    if (!bloodO) return;
    let currentText = bloodO.textContent.match(/\d+/);
    if(!currentText) return;
    let currentO = parseInt(currentText[0]);
    if (Math.random() > 0.4) {
      currentO += (Math.random() > 0.5 ? 1 : -1);
      if (currentO < 5) currentO = 5;
      bloodO.innerHTML = currentO + ' <span style="font-size:12px;font-weight:400;color:var(--text-muted)">Units</span>';
      flashCard('blood-o-card');
    }
  }, 8000);

  setInterval(() => {
    if (!bloodAB) return;
    let currentText = bloodAB.textContent.match(/\d+/);
    if(!currentText) return;
    let currentAB = parseInt(currentText[0]);
    if (Math.random() > 0.7) {
      currentAB += (Math.random() > 0.5 ? 1 : -1);
      if (currentAB < 1) currentAB = 1; if (currentAB > 10) currentAB = 10;
      bloodAB.innerHTML = currentAB + ' <span style="font-size:12px;font-weight:400;color:var(--text-muted)">Units</span>';
      flashCard('blood-ab-card');
    }
  }, 12000);
}

// ============================================================
// AI VISION ANALYZER (SIMULATED)
// ============================================================
function handleVisionUpload(input) {
  const file = input.files[0];
  if (!file) return;

  const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
  if (!validTypes.includes(file.type)) {
    showToast('Invalid File', 'Please upload a JPG, PNG, or PDF file.', 'error');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showToast('File Too Large', 'Maximum file size is 5MB.', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('vision-upload-zone').style.display = 'none';
    const preview = document.getElementById('vision-preview');
    preview.style.display = 'block';
    
    // For simplicity, we just show a generic PDF icon if it's a PDF, or the image itself
    if (file.type === 'application/pdf') {
      document.getElementById('vision-img-preview').src = 'https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg';
    } else {
      document.getElementById('vision-img-preview').src = e.target.result;
    }
    
    // Reset result section
    const res = document.getElementById('vision-result');
    res.innerHTML = `
      <div style="text-align:center;padding:60px 20px;background:var(--bg-card);border:2px dashed var(--border-light);border-radius:var(--radius-xl)">
        <div style="font-size:60px;margin-bottom:16px">👁️</div>
        <h3 style="font-family:var(--font-heading);color:var(--text-dark);margin-bottom:8px">Vision Ready</h3>
        <p style="color:var(--text-muted);font-size:14px">Upload a file to get an AI-powered summary and insights.</p>
      </div>`;
  };
  reader.readAsDataURL(file);
}

function clearVisionUpload(e) {
  if (e) e.preventDefault();
  const input = document.getElementById('vision-file-input');
  input.value = '';
  document.getElementById('vision-upload-zone').style.display = 'block';
  document.getElementById('vision-preview').style.display = 'none';
  document.getElementById('vision-img-preview').src = '';
  
  const res = document.getElementById('vision-result');
  res.innerHTML = `
    <div style="text-align:center;padding:60px 20px;background:var(--bg-card);border:2px dashed var(--border-light);border-radius:var(--radius-xl)">
      <div style="font-size:60px;margin-bottom:16px">👁️</div>
      <h3 style="font-family:var(--font-heading);color:var(--text-dark);margin-bottom:8px">Vision Ready</h3>
      <p style="color:var(--text-muted);font-size:14px">Upload a file to get an AI-powered summary and insights.</p>
    </div>`;
}

function analyzeVisionImage() {
  const resultDiv = document.getElementById('vision-result');
  
  resultDiv.innerHTML = `
    <div style="padding:40px;background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius-xl);text-align:center">
      <div class="pulse-ring" style="width:40px;height:40px;margin:0 auto 20px auto;background:var(--accent)"></div>
      <h3 style="font-family:var(--font-heading);color:var(--text-dark);margin-bottom:8px">Analyzing Image...</h3>
      <p style="color:var(--text-muted);font-size:14px">Gemini Vision is processing the document and extracting medical insights.</p>
    </div>
  `;
  
  // Simulate API Delay
  setTimeout(() => {
    resultDiv.innerHTML = `
      <div style="background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius-xl);padding:32px;box-shadow:var(--shadow-soft);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid var(--border-light)">
          <div style="width:48px;height:48px;border-radius:50%;background:rgba(0,212,200,0.1);display:flex;align-items:center;justify-content:center;color:var(--accent);font-size:24px">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div>
            <h3 style="font-family:var(--font-heading);font-size:20px;color:var(--text-dark)">AI Analysis Complete</h3>
            <div style="font-size:13px;color:rgba(0,212,200,0.8);font-weight:600">Powered by Gemini Vision</div>
          </div>
        </div>
        
        <div style="margin-bottom:24px">
          <h4 style="font-size:15px;color:var(--text-dark);margin-bottom:12px;font-weight:700">Document Type Detected</h4>
          <span style="background:rgba(139,92,246,0.1);color:#8b5cf6;padding:6px 12px;border-radius:var(--radius-full);font-size:13px;font-weight:600">Complete Blood Count (CBC) Report</span>
        </div>
        
        <div style="margin-bottom:24px">
          <h4 style="font-size:15px;color:var(--text-dark);margin-bottom:12px;font-weight:700">Key Findings</h4>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px">
            <li style="display:flex;gap:12px"><i class="fa-solid fa-check-circle" style="color:var(--success);margin-top:4px"></i><span style="font-size:14px;color:var(--text-muted)"><strong>Hemoglobin (Hb):</strong> 13.5 g/dL (Normal Range)</span></li>
            <li style="display:flex;gap:12px"><i class="fa-solid fa-triangle-exclamation" style="color:var(--warning);margin-top:4px"></i><span style="font-size:14px;color:var(--text-muted)"><strong>Total Leukocyte Count:</strong> 11,500 /cumm (Slightly Elevated) - May indicate a mild infection.</span></li>
            <li style="display:flex;gap:12px"><i class="fa-solid fa-check-circle" style="color:var(--success);margin-top:4px"></i><span style="font-size:14px;color:var(--text-muted)"><strong>Platelet Count:</strong> 2.5 Lakhs /cumm (Normal Range)</span></li>
          </ul>
        </div>
        
        <div style="padding:16px;background:rgba(231,76,60,0.05);border:1px solid rgba(231,76,60,0.2);border-radius:var(--radius-md)">
          <div style="font-weight:700;color:var(--danger);font-size:14px;margin-bottom:8px">AI Recommendation</div>
          <p style="font-size:13px;color:var(--text-muted);margin:0;line-height:1.6">The slightly elevated leukocyte count suggests a possible mild infection or inflammation. It is recommended to consult a general physician for a proper clinical correlation.</p>
          <a href="appointments.html" class="btn btn-primary btn-sm" style="margin-top:12px;display:inline-flex"><i class="fa-solid fa-user-doctor"></i> Book Consultation</a>
        </div>
      </div>
    `;
    showToast('Analysis Complete', 'Gemini Vision has finished scanning your uploaded document.', 'success');
  }, 2500);
}

// Expose global functions
window.openDoctorModal = openDoctorModal;
window.closeDoctorModal = closeDoctorModal;
window.initAppointmentSystem = initAppointmentSystem;
window.initPatientPortal = initPatientPortal;
window.initAIHealthPage = initAIHealthPage;
window.initOPDQueue = initOPDQueue;
window.initMentalHealthTracker = initMentalHealthTracker;
window.initCharts = initCharts;
window.initBlogSearch = initBlogSearch;
window.initDoctorFilter = initDoctorFilter;
window.initPharmacy = initPharmacy;
window.initGlossary = initGlossary;
window.initContactForm = initContactForm;
window.initMap = initMap;
window.downloadAppointmentCard = downloadAppointmentCard;
window.handleVisionUpload = handleVisionUpload;
window.clearVisionUpload = clearVisionUpload;
window.analyzeVisionImage = analyzeVisionImage;
window.showToast = null; // placeholder, set in initToastSystem
