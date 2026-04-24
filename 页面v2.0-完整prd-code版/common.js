/**
 * ============================================================
 * 敢步 AI求职陪伴助手 V2.0 - 公共脚本
 * 品牌名：敢步 | Slogan：从害怕开始，到敢于行动！
 * ============================================================
 */

;(function (global) {
  'use strict';

  /* ======================== 1. Toast 系统 ======================== */
  const Toast = (() => {
    let container = null;

    function getContainer() {
      if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      return container;
    }

    const ICONS = {
      success: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      error: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
      warning: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      info: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
      primary: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
    };

    function show(message, type = 'primary', duration = 2500) {
      const c = getContainer();
      const el = document.createElement('div');
      el.className = `toast toast--${type}`;
      el.innerHTML = `${ICONS[type] || ICONS.primary}<span class="toast__text">${message}</span>`;
      c.appendChild(el);

      setTimeout(() => {
        el.classList.add('toast--exit');
        el.addEventListener('animationend', () => el.remove());
      }, duration);

      return el;
    }

    return {
      show,
      success: (msg, dur) => show(msg, 'success', dur),
      error: (msg, dur) => show(msg, 'error', dur),
      warning: (msg, dur) => show(msg, 'warning', dur),
      info: (msg, dur) => show(msg, 'info', dur)
    };
  })();

  /* ======================== 2. Modal / Bottom Sheet 系统 ======================== */
  const Modal = (() => {
    let overlay = null;
    let currentSheet = null;
    let currentOptions = {};

    function createOverlay() {
      if (overlay) return overlay;
      overlay = document.createElement('div');
      overlay.className = 'overlay';
      overlay.addEventListener('click', () => close());
      document.body.appendChild(overlay);
      return overlay;
    }

    function show(options = {}) {
      const {
        type = 'bottom-sheet', // 'bottom-sheet' | 'center'
        title = '',
        content = '',         // HTML string or DOM element
        buttons = [],         // [{ text, type, onClick }]
        closable = true,
        swipeDown = true
      } = options;

      currentOptions = { closable, swipeDown };

      // 关闭已有弹窗
      close();

      const ov = createOverlay();

      if (type === 'bottom-sheet') {
        const sheet = document.createElement('div');
        sheet.className = 'bottom-sheet';
        sheet.innerHTML = `
          <div class="bottom-sheet__handle"></div>
          ${title ? `<div class="bottom-sheet__header"><div class="bottom-sheet__title">${title}</div></div>` : ''}
          <div class="bottom-sheet__body">${typeof content === 'string' ? content : ''}</div>
          ${buttons.length ? `<div class="bottom-sheet__footer">${buttons.map((b, i) =>
            `<button class="btn btn--${b.type || 'primary'} btn--block" data-btn-index="${i}">${b.text}</button>`
          ).join('')}</div>` : ''}
        `;

        if (typeof content !== 'string' && content instanceof HTMLElement) {
          sheet.querySelector('.bottom-sheet__body').appendChild(content);
        }

        document.body.appendChild(sheet);
        currentSheet = sheet;

        // 按钮事件
        sheet.querySelectorAll('[data-btn-index]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.btnIndex);
            if (buttons[idx] && buttons[idx].onClick) {
              buttons[idx].onClick();
            }
          });
        });

        // 滑动关闭
        if (swipeDown) {
          initSwipeDown(sheet);
        }

        requestAnimationFrame(() => {
          ov.classList.add('overlay--visible');
          sheet.classList.add('bottom-sheet--visible');
        });

      } else if (type === 'center') {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay modal-overlay--center';
        modal.innerHTML = `
          <div class="modal-content card" style="padding:var(--space-lg);">
            ${title ? `<div style="font-size:var(--font-lg);font-weight:600;margin-bottom:var(--space-md);text-align:center;">${title}</div>` : ''}
            <div class="modal-body" style="margin-bottom:var(--space-lg);">${typeof content === 'string' ? content : ''}</div>
            ${buttons.length ? `<div style="display:flex;gap:var(--space-sm);">${buttons.map((b, i) =>
              `<button class="btn btn--${b.type || 'primary'}" style="flex:1;" data-btn-index="${i}">${b.text}</button>`
            ).join('')}</div>` : ''}
          </div>
        `;

        if (typeof content !== 'string' && content instanceof HTMLElement) {
          modal.querySelector('.modal-body').appendChild(content);
        }

        document.body.appendChild(modal);
        currentSheet = modal;

        modal.querySelectorAll('[data-btn-index]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.btnIndex);
            if (buttons[idx] && buttons[idx].onClick) {
              buttons[idx].onClick();
            }
          });
        });

        requestAnimationFrame(() => {
          modal.classList.add('modal-overlay--visible');
        });
      }
    }

    function close() {
      if (overlay) {
        overlay.classList.remove('overlay--visible');
      }
      if (currentSheet) {
        if (currentSheet.classList.contains('bottom-sheet')) {
          currentSheet.classList.remove('bottom-sheet--visible');
          currentSheet.addEventListener('transitionend', () => {
            if (currentSheet && currentSheet.parentNode) {
              currentSheet.parentNode.removeChild(currentSheet);
            }
            currentSheet = null;
          }, { once: true });
        } else {
          currentSheet.classList.remove('modal-overlay--visible');
          currentSheet.addEventListener('transitionend', () => {
            if (currentSheet && currentSheet.parentNode) {
              currentSheet.parentNode.removeChild(currentSheet);
            }
            currentSheet = null;
          }, { once: true });
        }
      }
    }

    function initSwipeDown(sheet) {
      const handle = sheet.querySelector('.bottom-sheet__handle');
      const body = sheet.querySelector('.bottom-sheet__body');
      let startY = 0;
      let currentY = 0;
      let isDragging = false;

      const onStart = (e) => {
        startY = e.touches ? e.touches[0].clientY : e.clientY;
        isDragging = true;
        sheet.style.transition = 'none';
      };

      const onMove = (e) => {
        if (!isDragging) return;
        currentY = (e.touches ? e.touches[0].clientY : e.clientY) - startY;
        if (currentY > 0) {
          sheet.style.transform = `translateX(-50%) translateY(${currentY}px)`;
        }
      };

      const onEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        sheet.style.transition = '';
        if (currentY > 100) {
          close();
        } else {
          sheet.style.transform = '';
          sheet.classList.add('bottom-sheet--visible');
        }
        currentY = 0;
      };

      // 在 handle 和 body 顶部区域启用滑动
      handle.addEventListener('touchstart', onStart, { passive: true });
      handle.addEventListener('touchmove', onMove, { passive: true });
      handle.addEventListener('touchend', onEnd);

      if (body) {
        body.addEventListener('touchstart', (e) => {
          if (body.scrollTop <= 0) {
            onStart(e);
          }
        }, { passive: true });
        body.addEventListener('touchmove', (e) => {
          if (body.scrollTop <= 0 && currentY >= 0) {
            onMove(e);
          }
        }, { passive: true });
        body.addEventListener('touchend', onEnd);
      }
    }

    return { show, close };
  })();

  /* ======================== 3. Loading 系统 ======================== */
  const Loading = (() => {
    let overlay = null;

    function getOverlay() {
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
          <div class="spinner"></div>
          <div class="loading-text">加载中...</div>
        `;
        document.body.appendChild(overlay);
      }
      return overlay;
    }

    function show(text) {
      const el = getOverlay();
      if (text) {
        el.querySelector('.loading-text').textContent = text;
      }
      requestAnimationFrame(() => {
        el.classList.add('loading-overlay--visible');
      });
    }

    function hide() {
      if (overlay) {
        overlay.classList.remove('loading-overlay--visible');
      }
    }

    function withLoading(promiseOrFn, text) {
      show(text);
      const p = typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn;
      return p.then((res) => {
        hide();
        return res;
      }).catch((err) => {
        hide();
        throw err;
      });
    }

    return { show, hide, withLoading };
  })();

  /* ======================== 4. Confetti 效果 ======================== */
  const Confetti = (() => {
    const COLORS = ['#FF6B6B', '#FFB347', '#4ECDC4', '#00B894', '#FDCB6E', '#74B9FF', '#A29BFE', '#FD79A8'];

    function fire(options = {}) {
      const {
        count = 60,
        duration = 3000,
        origin = { x: 0.5, y: 0.5 }
      } = options;

      const container = document.createElement('div');
      container.className = 'confetti-container';
      document.body.appendChild(container);

      const pieces = [];

      for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const size = Math.random() * 8 + 6;
        const left = origin.x * 100 + (Math.random() - 0.5) * 40;
        const delay = Math.random() * 0.5;
        const rotation = Math.random() * 360;
        const shapes = ['50%', '2px', '0'];
        const borderRadius = shapes[Math.floor(Math.random() * shapes.length)];

        piece.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          left: ${left}%;
          top: ${origin.y * 100}%;
          border-radius: ${borderRadius};
          animation-delay: ${delay}s;
          animation-duration: ${duration / 1000 + Math.random()}s;
          transform: rotate(${rotation}deg);
        `;

        container.appendChild(piece);
        pieces.push(piece);
      }

      setTimeout(() => {
        container.remove();
      }, duration + 1000);
    }

    return { fire };
  })();

  /* ======================== 5. animateNumber 数字滚动动画 ======================== */
  function animateNumber(element, target, options = {}) {
    const {
      duration = 1000,
      prefix = '',
      suffix = '',
      decimals = 0,
      separator = false,
      easing = 'easeOutCubic'
    } = options;

    const start = 0;
    const startTime = performance.now();

    const easingFns = {
      linear: t => t,
      easeOutCubic: t => 1 - Math.pow(1 - t, 3),
      easeOutExpo: t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
      easeInOutQuad: t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
    };

    const easingFn = easingFns[easing] || easingFns.easeOutCubic;

    function formatNumber(num) {
      let fixed = num.toFixed(decimals);
      if (separator) {
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        fixed = parts.join('.');
      }
      return prefix + fixed + suffix;
    }

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easingFn(progress);
      const current = start + (target - start) * easedProgress;

      if (typeof element === 'string') {
        const el = document.querySelector(element);
        if (el) el.textContent = formatNumber(current);
      } else if (element instanceof HTMLElement) {
        element.textContent = formatNumber(current);
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /* ======================== 6. typewriter 打字机效果 ======================== */
  function typewriter(element, text, options = {}) {
    const {
      speed = 50,
      callback = null,
      startDelay = 0
    } = options;

    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    return new Promise((resolve) => {
      setTimeout(() => {
        let i = 0;
        el.textContent = '';

        function type() {
          if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
          } else {
            if (callback) callback();
            resolve();
          }
        }

        type();
      }, startDelay);
    });
  }

  /* ======================== 7. Store (localStorage 封装) ======================== */
  const Store = (() => {
    const PREFIX = 'ganbu_';

    function getKey(key) {
      return PREFIX + key;
    }

    function set(key, value) {
      try {
        const serialized = JSON.stringify(value);
        localStorage.setItem(getKey(key), serialized);
        return true;
      } catch (e) {
        console.warn('Store.set error:', e);
        return false;
      }
    }

    function get(key, defaultValue = null) {
      try {
        const serialized = localStorage.getItem(getKey(key));
        if (serialized === null) return defaultValue;
        return JSON.parse(serialized);
      } catch (e) {
        console.warn('Store.get error:', e);
        return defaultValue;
      }
    }

    function remove(key) {
      try {
        localStorage.removeItem(getKey(key));
        return true;
      } catch (e) {
        return false;
      }
    }

    function clear() {
      try {
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(PREFIX)) {
            keysToRemove.push(k);
          }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
        return true;
      } catch (e) {
        return false;
      }
    }

    function has(key) {
      return localStorage.getItem(getKey(key)) !== null;
    }

    return { set, get, remove, clear, has };
  })();

  /* ======================== 8. initTabs Tab 切换 ======================== */
  function initTabs(tabContainer, options = {}) {
    const {
      defaultIndex = 0,
      onChange = null,
      indicatorSelector = '.tabs__indicator',
      itemSelector = '.tabs__item',
      activeClassName = 'tabs__item--active'
    } = options;

    const container = typeof tabContainer === 'string'
      ? document.querySelector(tabContainer)
      : tabContainer;

    if (!container) return null;

    const items = container.querySelectorAll(itemSelector);
    const indicator = container.querySelector(indicatorSelector);

    function setActive(index, animate = true) {
      items.forEach((item, i) => {
        item.classList.toggle(activeClassName, i === index);
      });

      if (indicator && items[index]) {
        const target = items[index];
        const containerRect = container.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        indicator.style.width = targetRect.width + 'px';
        indicator.style.left = (targetRect.left - containerRect.left) + 'px';
      }

      if (onChange) {
        onChange(index, items[index]);
      }
    }

    // 绑定点击
    items.forEach((item, index) => {
      item.addEventListener('click', () => {
        setActive(index);
      });
    });

    // 初始化
    requestAnimationFrame(() => {
      setActive(defaultIndex, false);
    });

    // 窗口 resize 更新指示器
    window.addEventListener('resize', () => {
      const activeIndex = Array.from(items).findIndex(item =>
        item.classList.contains(activeClassName)
      );
      if (activeIndex >= 0) {
        setActive(activeIndex, false);
      }
    });

    return {
      setActive,
      getActiveIndex: () => {
        return Array.from(items).findIndex(item =>
          item.classList.contains(activeClassName)
        );
      }
    };
  }

  /* ======================== 9. initCheckboxes Checkbox 切换 ======================== */
  function initCheckboxes(container, options = {}) {
    const {
      onChange = null,
      checkboxSelector = '.checkbox__input'
    } = options;

    const root = typeof container === 'string'
      ? document.querySelector(container)
      : container;

    if (!root) return null;

    const checkboxes = root.querySelectorAll(checkboxSelector);

    checkboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        if (onChange) {
          onChange(getValues());
        }
      });
    });

    function getValues() {
      const values = [];
      checkboxes.forEach(cb => {
        if (cb.checked) {
          values.push(cb.value || cb.name);
        }
      });
      return values;
    }

    function setValues(vals) {
      checkboxes.forEach(cb => {
        const val = cb.value || cb.name;
        cb.checked = vals.includes(val);
      });
      if (onChange) onChange(getValues());
    }

    function toggleAll(checked) {
      checkboxes.forEach(cb => { cb.checked = checked; });
      if (onChange) onChange(getValues());
    }

    function isChecked(val) {
      return Array.from(checkboxes).some(cb =>
        (cb.value || cb.name) === val && cb.checked
      );
    }

    return { getValues, setValues, toggleAll, isChecked };
  }

  /* ======================== 10. observeAnimations 滚动进入动画 ======================== */
  function observeAnimations(options = {}) {
    const {
      selector = '.scroll-animate',
      threshold = 0.15,
      rootMargin = '0px 0px -50px 0px',
      once = true
    } = options;

    const elements = document.querySelectorAll(selector);
    if (!elements.length) return null;

    if (!('IntersectionObserver' in window)) {
      // 降级处理：直接显示
      elements.forEach(el => el.classList.add('scroll-animate--visible'));
      return null;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // 添加延迟以产生错落效果
          const delay = entry.target.dataset.delay || (index * 80);
          setTimeout(() => {
            entry.target.classList.add('scroll-animate--visible');
          }, delay);

          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          entry.target.classList.remove('scroll-animate--visible');
        }
      });
    }, {
      threshold,
      rootMargin
    });

    elements.forEach(el => observer.observe(el));

    return observer;
  }

  /* ======================== 11. 页面进入/退出过渡动画 ======================== */
  const PageTransition = (() => {
    function enter() {
      const page = document.querySelector('.page') || document.body;
      page.classList.remove('page-exit');
      page.classList.add('page-enter');
      page.addEventListener('animationend', () => {
        page.classList.remove('page-enter');
      }, { once: true });
    }

    function exit(callback) {
      const page = document.querySelector('.page') || document.body;
      page.classList.remove('page-enter');
      page.classList.add('page-exit');
      page.addEventListener('animationend', () => {
        page.classList.remove('page-exit');
        if (callback) callback();
      }, { once: true });
    }

    function init() {
      // 页面加载时自动执行进入动画
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', enter);
      } else {
        enter();
      }

      // 拦截返回按钮
      document.querySelectorAll('.header__back').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const href = btn.getAttribute('href') || btn.dataset.href;
          if (href && href !== '#' && href !== 'javascript:void(0)') {
            e.preventDefault();
            exit(() => {
              window.location.href = href;
            });
          } else {
            exit(() => {
              if (window.history.length > 1) {
                window.history.back();
              }
            });
          }
        });
      });
    }

    return { enter, exit, init };
  })();

  /* ======================== 12. chatHelper 聊天辅助 ======================== */
  const chatHelper = (() => {
    const AI_AVATAR_TEXT = '敢步';

    /**
     * 添加 AI 消息（带打字机效果）
     */
    function addAIMessage(container, text, callback) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (!el) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'chat-message--ai';
      wrapper.innerHTML = `
        <div class="chat-avatar">${AI_AVATAR_TEXT}</div>
        <div class="chat-bubble"></div>
      `;
      el.appendChild(wrapper);

      const bubble = wrapper.querySelector('.chat-bubble');
      typewriter(bubble, text, {
        speed: 35,
        callback: () => {
          scrollToBottom(el);
          if (callback) callback();
        }
      });

      scrollToBottom(el);
    }

    /**
     * 添加用户消息
     */
    function addUserMessage(container, text) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (!el) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'chat-message--user';
      wrapper.innerHTML = `<div class="chat-bubble">${escapeHtml(text)}</div>`;
      el.appendChild(wrapper);

      scrollToBottom(el);
    }

    /**
     * 添加快捷回复按钮
     */
    function addQuickReplies(container, options, callback) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (!el) return;

      const group = document.createElement('div');
      group.className = 'quick-replies';

      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quick-reply-btn';
        btn.textContent = typeof opt === 'string' ? opt : opt.text;
        btn.addEventListener('click', () => {
          // 禁用所有按钮
          group.querySelectorAll('.quick-reply-btn').forEach(b => {
            b.disabled = true;
            b.style.opacity = '0.5';
          });
          // 高亮选中
          btn.style.opacity = '1';
          btn.style.background = 'var(--primary)';
          btn.style.color = 'var(--text-inverse)';

          if (callback) {
            callback(typeof opt === 'string' ? opt : opt.value || opt.text);
          }
        });
        group.appendChild(btn);
      });

      el.appendChild(group);
      scrollToBottom(el);
    }

    /**
     * 显示打字指示器
     */
    function showTypingIndicator(container) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (!el) return;

      const indicator = document.createElement('div');
      indicator.className = 'typing-indicator';
      indicator.dataset.typing = 'true';
      indicator.innerHTML = `
        <div class="chat-avatar">${AI_AVATAR_TEXT}</div>
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      `;
      el.appendChild(indicator);
      scrollToBottom(el);
    }

    /**
     * 隐藏打字指示器
     */
    function hideTypingIndicator(container) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (!el) return;

      const indicator = el.querySelector('[data-typing="true"]');
      if (indicator) {
        indicator.remove();
      }
    }

    /**
     * 滚动到底部
     */
    function scrollToBottom(container) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (!el) return;

      requestAnimationFrame(() => {
        el.scrollTop = el.scrollHeight;
      });
    }

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    return {
      addAIMessage,
      addUserMessage,
      addQuickReplies,
      showTypingIndicator,
      hideTypingIndicator,
      scrollToBottom
    };
  })();

  /* ======================== 13. AI 教练预设回复数据 ======================== */
  const CoachData = (() => {
    // 欢迎语
    const greetings = [
      '你好呀！我是敢步AI教练，你的求职陪伴伙伴。无论你现在处于什么阶段，我都会陪你一起走。告诉我，你现在最大的求职困惑是什么？',
      '欢迎来到敢步！从害怕开始，到敢于行动——这就是我们的理念。你现在是大几呢？有什么我可以帮你的吗？',
      '嗨！很高兴见到你。求职路上不用一个人扛，我随时在这里。你想从哪里开始聊起？'
    ];

    // 按场景分类的回复
    const responses = {
      // 简历相关
      resume: {
        keywords: ['简历', 'CV', 'cv', '履历', '写简历'],
        replies: [
          '写简历确实让人头疼，但别担心，我们一步步来。首先，你能告诉我你目前有哪些经历吗？比如实习、项目、比赛、社团活动等。',
          '好的，简历是求职的第一步。我建议我们用"STAR法则"来梳理你的经历：Situation（情境）、Task（任务）、Action（行动）、Result（结果）。你能先选一个你觉得最亮眼的经历吗？',
          '简历的核心是"匹配度"。与其写一大堆，不如精准匹配目标岗位。你有心仪的岗位或公司吗？我们可以先分析一下JD（职位描述）。'
        ],
        quickReplies: ['我有实习经历', '我只有项目经验', '我还没有什么经历', '帮我分析JD']
      },

      // 面试相关
      interview: {
        keywords: ['面试', '自我介绍', 'HR面', '技术面', '群面'],
        replies: [
          '面试紧张是正常的！其实面试就像聊天，关键是提前准备好。我们先从"自我介绍"开始练习怎么样？大概1-2分钟就好。',
          '面试准备我推荐"3步法"：1）了解公司和岗位 2）准备STAR故事 3）模拟练习。你想先从哪一步开始？',
          '面试中最常被问到的问题TOP 5：自我介绍、为什么选我们公司、你的优缺点、遇到最大的困难、未来规划。你想先练哪个？'
        ],
        quickReplies: ['练习自我介绍', '模拟面试', '常见面试题', '面试技巧']
      },

      // 职业规划
      career: {
        keywords: ['方向', '迷茫', '不知道', '规划', '职业', '选择'],
        replies: [
          '迷茫是很正常的，很多同学都会经历这个阶段。我们可以先做一个简单的自我探索：你平时最喜欢做什么？哪些事情让你有成就感？',
          '职业规划不是一次性决定的，而是一个不断尝试和调整的过程。我们可以先聊聊你的兴趣、优势和价值观，帮你缩小范围。',
          '我理解你的感受。不如我们这样：先列出你"绝对不想做"的事情，有时候排除法比选择法更容易。'
        ],
        quickReplies: ['帮我探索方向', '我的优势是什么', '行业对比', '先排除不想做的']
      },

      // 情绪支持
      emotion: {
        keywords: ['焦虑', '害怕', '紧张', '担心', '压力', '崩溃', '不行', '做不到'],
        replies: [
          '我听到你的感受了，这些情绪都是真实的，也是被允许的。求职确实是一段充满不确定性的旅程，但请记住：你已经迈出了第一步，这本身就很勇敢。',
          '深呼吸，你做得比你想象的要好。每个人都会经历焦虑，关键是不要让焦虑阻止你行动。我们可以把大目标拆成小步骤，一步一步来。',
          '你现在的感受完全可以理解。与其想着"万一失败了怎么办"，不如试试"如果成功了会怎样"。敢步的意义就是——从害怕开始，到敢于行动。'
        ],
        quickReplies: ['我需要鼓励', '帮我拆解目标', '讲个成功案例', '我准备好了']
      },

      // JD分析
      jd: {
        keywords: ['JD', '职位', '岗位', '招聘', '要求', '描述'],
        replies: [
          '分析JD是很有策略的一步！你可以把JD内容发给我，我会帮你拆解出：1）核心技能要求 2）加分项 3）隐藏关键词 4）你可以如何匹配。',
          '好的，JD分析我来帮你。请把职位描述发过来，我会帮你提炼关键信息，并给出针对性的准备建议。'
        ],
        quickReplies: ['我来粘贴JD', '教我怎么分析JD', '有哪些常见关键词']
      },

      // 技能提升
      skills: {
        keywords: ['技能', '学习', '提升', '不会', '要学什么', '能力'],
        replies: [
          '技能提升最有效的方式是"以战代练"——直接从实际项目和面试需求出发来学习。你目前最想提升哪方面的能力呢？',
          '好的，我们可以帮你制定一个学习计划。一般来说，求职技能可以分为：硬技能（技术/工具）和软技能（沟通/协作）。你想先看哪个方向？'
        ],
        quickReplies: ['硬技能提升', '软技能提升', '制定学习计划', '推荐学习资源']
      }
    };

    // 默认回复
    const defaultReplies = [
      '嗯嗯，我在听。能再详细说说你的情况吗？这样我可以给你更有针对性的建议。',
      '好的，我理解了。让我想想怎么帮你...你觉得目前最紧迫需要解决的问题是什么？',
      '这个问题很好！我们可以从几个角度来分析。你更倾向于哪种方式？',
      '我明白了。不如我们换个思路，先做一个小测试，帮你更好地了解自己的情况？'
    ];

    /**
     * 根据用户输入匹配回复
     */
    function getResponse(userText) {
      const text = userText.toLowerCase();

      for (const category of Object.values(responses)) {
        for (const keyword of category.keywords) {
          if (text.includes(keyword.toLowerCase())) {
            const reply = category.replies[Math.floor(Math.random() * category.replies.length)];
            const quickReplies = category.quickReplies || [];
            return { reply, quickReplies };
          }
        }
      }

      return {
        reply: defaultReplies[Math.floor(Math.random() * defaultReplies.length)],
        quickReplies: ['聊聊简历', '准备面试', '职业规划', '我有点焦虑']
      };
    }

    /**
     * 获取随机欢迎语
     */
    function getGreeting() {
      return greetings[Math.floor(Math.random() * greetings.length)];
    }

    /**
     * 模拟AI回复流程（带打字指示器和延迟）
     */
    function simulateReply(chatContainer, userText, callback) {
      const el = typeof chatContainer === 'string'
        ? document.querySelector(chatContainer)
        : chatContainer;

      // 显示打字指示器
      chatHelper.showTypingIndicator(el);

      // 模拟延迟
      const delay = 800 + Math.random() * 1200;
      setTimeout(() => {
        chatHelper.hideTypingIndicator(el);
        const { reply, quickReplies } = getResponse(userText);

        chatHelper.addAIMessage(el, reply, () => {
          if (quickReplies && quickReplies.length) {
            chatHelper.addQuickReplies(el, quickReplies, (selected) => {
              chatHelper.addUserMessage(el, selected);
              if (callback) {
                callback(selected);
              } else {
                simulateReply(el, selected, callback);
              }
            });
          }
        });
      }, delay);
    }

    return {
      greetings,
      responses,
      defaultReplies,
      getResponse,
      getGreeting,
      simulateReply
    };
  })();

  /* ======================== 14. 工具函数 ======================== */
  const Utils = (() => {
    /**
     * 防抖
     */
    function debounce(fn, delay = 300) {
      let timer = null;
      return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
      };
    }

    /**
     * 节流
     */
    function throttle(fn, interval = 300) {
      let lastTime = 0;
      return function (...args) {
        const now = Date.now();
        if (now - lastTime >= interval) {
          lastTime = now;
          fn.apply(this, args);
        }
      };
    }

    /**
     * 格式化日期
     */
    function formatDate(date, format = 'YYYY-MM-DD') {
      const d = new Date(date);
      const map = {
        'YYYY': d.getFullYear(),
        'MM': String(d.getMonth() + 1).padStart(2, '0'),
        'DD': String(d.getDate()).padStart(2, '0'),
        'HH': String(d.getHours()).padStart(2, '0'),
        'mm': String(d.getMinutes()).padStart(2, '0'),
        'ss': String(d.getSeconds()).padStart(2, '0')
      };
      let result = format;
      for (const [key, value] of Object.entries(map)) {
        result = result.replace(key, value);
      }
      return result;
    }

    /**
     * 相对时间
     */
    function timeAgo(date) {
      const now = new Date();
      const d = new Date(date);
      const diff = (now - d) / 1000;

      if (diff < 60) return '刚刚';
      if (diff < 3600) return Math.floor(diff / 60) + '分钟前';
      if (diff < 86400) return Math.floor(diff / 3600) + '小时前';
      if (diff < 2592000) return Math.floor(diff / 86400) + '天前';
      return formatDate(date);
    }

    /**
     * 深拷贝
     */
    function deepClone(obj) {
      return JSON.parse(JSON.stringify(obj));
    }

    /**
     * 生成唯一ID
     */
    function uid() {
      return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }

    /**
     * 简单的模板引擎
     */
    function render(template, data) {
      return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
        return data[key] !== undefined ? data[key] : match;
      });
    }

    /**
     * 移动端震动反馈
     */
    function vibrate(pattern = 10) {
      if (navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    }

    return {
      debounce,
      throttle,
      formatDate,
      timeAgo,
      deepClone,
      uid,
      render,
      vibrate
    };
  })();

  /* ======================== 导出 ======================== */
  global.Ganbu = {
    Toast,
    Modal,
    Loading,
    Confetti,
    Store,
    PageTransition,
    chatHelper,
    CoachData,
    Utils,
    animateNumber,
    typewriter,
    initTabs,
    initCheckboxes,
    observeAnimations
  };

})(window);
