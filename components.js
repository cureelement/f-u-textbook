/**
 * 身體與心靈的自由邊界 - 組件庫
 * 統一的UI組件系統
 */

// ========================================
// 導航組件
// ========================================
class Navigation {
  constructor() {
    this.mobileMenuButton = document.getElementById('mobile-menu-button');
    this.mobileMenu = document.getElementById('mobile-menu');
    this.init();
  }

  init() {
    if (this.mobileMenuButton && this.mobileMenu) {
      this.mobileMenuButton.addEventListener('click', () => this.toggleMobileMenu());
      this.closeMobileMenuOnLinkClick();
    }
    this.initSmoothScrolling();
  }

  toggleMobileMenu() {
    this.mobileMenu.classList.toggle('hidden');
    const icon = this.mobileMenuButton.querySelector('i');
    if (this.mobileMenu.classList.contains('hidden')) {
      icon.className = 'fas fa-bars text-xl';
    } else {
      icon.className = 'fas fa-times text-xl';
    }
  }

  closeMobileMenuOnLinkClick() {
    const mobileLinks = this.mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        this.mobileMenu.classList.add('hidden');
        const icon = this.mobileMenuButton.querySelector('i');
        icon.className = 'fas fa-bars text-xl';
      });
    });
  }

  initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// ========================================
// 動畫組件
// ========================================
class AnimationController {
  constructor() {
    this.initAOS();
    this.initParticles();
    this.initScrollAnimations();
  }

  initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100
      });
    }
  }

  initParticles() {
    if (typeof particlesJS !== 'undefined') {
      particlesJS('particles-js', {
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: '#fbbf24' },
          shape: { type: 'circle' },
          opacity: { value: 0.5, random: false },
          size: { value: 3, random: true },
          line_linked: { enable: true, distance: 150, color: '#fbbf24', opacity: 0.4, width: 1 },
          move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
        },
        interactivity: {
          detect_on: 'canvas',
          events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
          modes: { 
            grab: { distance: 400, line_linked: { opacity: 1 } }, 
            bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 }, 
            repulse: { distance: 200, duration: 0.4 }, 
            push: { particles_nb: 4 }, 
            remove: { particles_nb: 2 } 
          }
        },
        retina_detect: true
      });
    }
  }

  initScrollAnimations() {
    // 自定義滾動動畫
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    // 觀察所有需要動畫的元素
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  }
}

// ========================================
// 測驗組件
// ========================================
class QuizComponent {
  constructor() {
    this.quizOptions = document.querySelectorAll('.quiz-option');
    this.nextStepDiv = document.getElementById('next-step');
    this.getRecommendationBtn = document.getElementById('get-recommendation');
    this.selectedOption = null;
    this.init();
  }

  init() {
    if (this.quizOptions.length > 0) {
      this.bindQuizEvents();
    }
  }

  bindQuizEvents() {
    this.quizOptions.forEach(option => {
      option.addEventListener('click', (e) => this.handleOptionClick(e));
    });

    if (this.getRecommendationBtn) {
      this.getRecommendationBtn.addEventListener('click', () => this.showRecommendation());
    }
  }

  handleOptionClick(e) {
    // 移除所有選項的active狀態
    this.quizOptions.forEach(opt => {
      opt.classList.remove('bg-primary-500', 'text-background-primary');
      opt.classList.add('bg-secondary-700');
    });

    // 添加active狀態到選中的選項
    const clickedOption = e.currentTarget;
    clickedOption.classList.remove('bg-secondary-700');
    clickedOption.classList.add('bg-primary-500', 'text-background-primary');

    // 存儲選中的選項
    this.selectedOption = clickedOption;

    // 顯示下一步按鈕
    if (this.nextStepDiv) {
      this.nextStepDiv.classList.remove('hidden');
      this.nextStepDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  showRecommendation() {
    if (!this.selectedOption) return;

    const result = this.selectedOption.textContent;
    let recommendation = '';

    if (result.includes('A')) {
      recommendation = '我們建議你從科學啟蒙層開始，先了解身體反應的科學基礎，慢慢建立對新體驗的認識。\n\n推薦閱讀：\n• 為什麼你的身體天生渴望被使用？\n• 高潮的化學反應\n• 被動接受的療癒力量';
    } else if (result.includes('B')) {
      recommendation = '你的謹慎態度很好！我們建議你從文化比較層開始，透過歷史和社會學的角度來理解各種體驗的意義。\n\n推薦閱讀：\n• 從古代後宮到現代開放式關係\n• 為什麼進步社會更接受性開放？\n• 不同文化中的性使用傳統';
    } else if (result.includes('C')) {
      recommendation = '你的開放態度很棒！我們建議你直接進入哲學美學層，探索更深層的體驗意義。\n\n推薦閱讀：\n• 被使用作為存在主義實踐\n• 羞恥感的雙重性\n• 被動式愉悅的日常實踐';
    } else if (result.includes('D')) {
      recommendation = '你的探索精神令人敬佩！我們建議你開始生活實踐層的探索，將理論應用到實際體驗中。\n\n推薦閱讀：\n• 一位女性的開放互動覺醒之旅\n• 如何在關係中建立信任與開放\n• 你的性開放指數測驗';
    }

    alert(recommendation);
  }
}

// ========================================
// 卡片組件
// ========================================
class CardComponent {
  constructor() {
    this.init();
  }

  init() {
    this.addHoverEffects();
    this.addClickEffects();
  }

  addHoverEffects() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.classList.add('hover-lift');
      });
      
      card.addEventListener('mouseleave', () => {
        card.classList.remove('hover-lift');
      });
    });
  }

  addClickEffects() {
    const clickableCards = document.querySelectorAll('.card[data-href]');
    clickableCards.forEach(card => {
      card.addEventListener('click', () => {
        const href = card.getAttribute('data-href');
        if (href) {
          window.location.href = href;
        }
      });
      
      // 添加鍵盤支持
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const href = card.getAttribute('data-href');
          if (href) {
            window.location.href = href;
          }
        }
      });
      
      // 設置tabindex以支持鍵盤導航
      card.setAttribute('tabindex', '0');
    });
  }
}

// ========================================
// 表單組件
// ========================================
class FormComponent {
  constructor() {
    this.init();
  }

  init() {
    this.initInputFocus();
    this.initFormValidation();
  }

  initInputFocus() {
    const inputs = document.querySelectorAll('.input');
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.classList.add('ring-2', 'ring-primary-500');
      });
      
      input.addEventListener('blur', () => {
        input.classList.remove('ring-2', 'ring-primary-500');
      });
    });
  }

  initFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        if (!this.validateForm(form)) {
          e.preventDefault();
        }
      });
    });
  }

  validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        this.showFieldError(field, '此欄位為必填');
        isValid = false;
      } else {
        this.clearFieldError(field);
      }
    });

    return isValid;
  }

  showFieldError(field, message) {
    this.clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-accent-500 text-sm mt-1';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
    field.classList.add('border-accent-500');
  }

  clearFieldError(field) {
    const errorDiv = field.parentNode.querySelector('.text-accent-500');
    if (errorDiv) {
      errorDiv.remove();
    }
    field.classList.remove('border-accent-500');
  }
}

// ========================================
// 工具函數
// ========================================
class Utils {
  // 防抖函數
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // 節流函數
  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // 滾動到元素
  static scrollToElement(element, offset = 0) {
    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }

  // 檢查元素是否在視窗中
  static isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  // 格式化日期
  static formatDate(date, options = {}) {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return new Intl.DateTimeFormat('zh-TW', { ...defaultOptions, ...options }).format(date);
  }

  // 生成隨機ID
  static generateId(prefix = 'id') {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// ========================================
// 主應用類
// ========================================
class App {
  constructor() {
    this.components = {};
    this.init();
  }

  init() {
    // 等待DOM加載完成
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
    } else {
      this.initializeComponents();
    }
  }

  initializeComponents() {
    // 初始化所有組件
    this.components.navigation = new Navigation();
    this.components.animation = new AnimationController();
    this.components.quiz = new QuizComponent();
    this.components.card = new CardComponent();
    this.components.form = new FormComponent();

    // 初始化全局事件
    this.initGlobalEvents();
  }

  initGlobalEvents() {
    // 滾動時更新導航狀態
    window.addEventListener('scroll', Utils.throttle(() => {
      this.updateNavigationOnScroll();
    }, 100));

    // 窗口大小改變時重新計算
    window.addEventListener('resize', Utils.debounce(() => {
      this.handleResize();
    }, 250));
  }

  updateNavigationOnScroll() {
    const nav = document.querySelector('nav');
    if (nav) {
      if (window.scrollY > 100) {
        nav.classList.add('bg-background-primary');
      } else {
        nav.classList.remove('bg-background-primary');
      }
    }
  }

  handleResize() {
    // 處理響應式變化
    if (window.innerWidth >= 768) {
      // 桌面端
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu) {
        mobileMenu.classList.add('hidden');
      }
    }
  }
}

// ========================================
// 導出組件
// ========================================
window.App = App;
window.Utils = Utils;
window.Navigation = Navigation;
window.AnimationController = AnimationController;
window.QuizComponent = QuizComponent;
window.CardComponent = CardComponent;
window.FormComponent = FormComponent;

// 自動初始化應用
new App();
