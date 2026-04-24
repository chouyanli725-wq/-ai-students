/* ===== 大学生AI求职助手 - 共享JS工具库 ===== */

// ===== Toast System =====
const Toast = {
  container: null,
  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(message, type = 'success', duration = 2500) {
    this.init();
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('toast-out');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },
  success(msg) { this.show(msg, 'success'); },
  error(msg) { this.show(msg, 'error'); },
  warning(msg) { this.show(msg, 'warning'); },
  info(msg) { this.show(msg, 'info'); }
};

// ===== Modal / Bottom Sheet =====
const Modal = {
  show(options = {}) {
    const { title = '', content = '', buttons = [], onClose = null } = options;
    // Remove existing
    this.close();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'modal-overlay';

    const sheet = document.createElement('div');
    sheet.className = 'bottom-sheet';
    sheet.id = 'bottom-sheet';

    let html = '<div class="sheet-handle"></div>';
    if (title) html += `<div class="sheet-header"><div class="sheet-title">${title}</div></div>`;
    if (content) html += `<div class="sheet-body">${content}</div>`;
    if (buttons.length) {
      html += '<div class="sheet-footer">';
      buttons.forEach(btn => {
        html += `<button class="btn ${btn.class || 'btn-primary'} btn-block" onclick="${btn.action || ''}">${btn.text}</button>`;
      });
      html += '</div>';
    }

    sheet.innerHTML = html;
    document.body.appendChild(overlay);
    document.body.appendChild(sheet);

    // Close on overlay click
    overlay.addEventListener('click', () => this.close());
    // Swipe down to close
    let startY = 0;
    sheet.addEventListener('touchstart', e => { startY = e.touches[0].clientY; });
    sheet.addEventListener('touchmove', e => {
      const diff = e.touches[0].clientY - startY;
      if (diff > 0) {
        sheet.style.transform = `translateX(-50%) translateY(${diff}px)`;
        overlay.style.opacity = 1 - diff / 400;
      }
    });
    sheet.addEventListener('touchend', e => {
      const diff = e.changedTouches[0].clientY - startY;
      if (diff > 100) this.close();
      else {
        sheet.style.transform = '';
        overlay.style.opacity = '';
      }
    });

    // Store onClose
    this._onClose = onClose;

    requestAnimationFrame(() => {
      overlay.classList.add('active');
      sheet.classList.add('active');
    });
  },
  close() {
    const overlay = document.getElementById('modal-overlay');
    const sheet = document.getElementById('bottom-sheet');
    if (overlay) {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    }
    if (sheet) {
      sheet.classList.remove('active');
      setTimeout(() => sheet.remove(), 300);
    }
    if (this._onClose) { this._onClose(); this._onClose = null; }
  }
};

// ===== Loading =====
const Loading = {
  show(text = '加载中...') {
    this.hide();
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'loading-overlay';
    overlay.innerHTML = `<div class="spinner"></div><div class="loading-text">${text}</div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('active'));
  },
  hide() {
    const el = document.getElementById('loading-overlay');
    if (el) {
      el.classList.remove('active');
      setTimeout(() => el.remove(), 300);
    }
  },
  async withLoading(fn, text = '处理中...') {
    this.show(text);
    try {
      const result = await fn();
      return result;
    } finally {
      this.hide();
    }
  }
};

// ===== Confetti =====
const Confetti = {
  trigger() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);
    const colors = ['#4F6EF7', '#34C759', '#FF9500', '#FF3B30', '#5AC8FA', '#AF52DE'];
    for (let i = 0; i < 30; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 0.5 + 's';
      piece.style.animationDuration = (1 + Math.random()) + 's';
      piece.style.width = (6 + Math.random() * 8) + 'px';
      piece.style.height = (6 + Math.random() * 8) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(piece);
    }
    setTimeout(() => container.remove(), 2500);
  }
};

// ===== Animate Number =====
function animateNumber(element, target, duration = 1000, suffix = '') {
  const start = 0;
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.round(start + (target - start) * eased);
    element.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ===== Ripple Effect =====
function addRipple(e, element) {
  const rect = element.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

// ===== Intersection Observer for scroll animations =====
function observeAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ===== Typewriter Effect =====
function typewriter(element, text, speed = 30, callback = null) {
  element.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

// ===== Local Storage Helpers =====
const Store = {
  get(key, defaultValue = null) {
    try {
      const value = localStorage.getItem('ai_job_' + key);
      return value ? JSON.parse(value) : defaultValue;
    } catch { return defaultValue; }
  },
  set(key, value) {
    try { localStorage.setItem('ai_job_' + key, JSON.stringify(value)); } catch {}
  },
  remove(key) {
    try { localStorage.removeItem('ai_job_' + key); } catch {}
  }
};

// ===== Tab Switcher =====
function initTabs(containerSelector = '.tabs-container') {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const tabs = container.querySelectorAll('.tab-btn');
  const panels = container.querySelectorAll('.tab-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      panels.forEach(p => {
        p.style.display = p.dataset.panel === target ? 'block' : 'none';
        if (p.dataset.panel === target) {
          p.classList.add('animate-fade');
          setTimeout(() => p.classList.remove('animate-fade'), 400);
        }
      });
      // Slide indicator
      const indicator = container.querySelector('.tab-indicator');
      if (indicator) {
        indicator.style.left = tab.offsetLeft + 'px';
        indicator.style.width = tab.offsetWidth + 'px';
      }
    });
  });

  // Set initial indicator position
  const activeTab = container.querySelector('.tab-btn.active');
  const indicator = container.querySelector('.tab-indicator');
  if (activeTab && indicator) {
    requestAnimationFrame(() => {
      indicator.style.left = activeTab.offsetLeft + 'px';
      indicator.style.width = activeTab.offsetWidth + 'px';
    });
  }
}

// ===== Checkbox Toggle =====
function initCheckboxes() {
  document.querySelectorAll('.checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      cb.classList.toggle('checked');
      const event = new CustomEvent('checkboxChange', { detail: { checked: cb.classList.contains('checked') } });
      cb.dispatchEvent(event);
    });
  });
}

// ===== Page Transition =====
function navigateTo(url) {
  document.body.style.opacity = '0';
  document.body.style.transform = 'translateX(-10px)';
  setTimeout(() => { window.location.href = url; }, 200);
}

// ===== Init on DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  observeAnimations();
  initCheckboxes();
  // Page enter animation
  document.body.style.opacity = '0';
  document.body.style.transform = 'translateX(10px)';
  document.body.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
    document.body.style.transform = 'translateX(0)';
  });
});
