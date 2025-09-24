// 導航組件 - 統一管理所有頁面的導航欄
class DynamicNavigationComponent {
    constructor() {
        this.navItems = [
            { href: 'index.html#philosophy', text: '哲學框架', icon: 'fas fa-brain' },
            { href: 'index.html#science', text: '科學探索', icon: 'fas fa-flask' },
            { href: 'index.html#practice', text: '生活實踐', icon: 'fas fa-heart' },
            { href: 'article17.html', text: '情趣變態玩法', icon: 'fas fa-mask' },
            { href: 'quiz.html', text: '自我測驗', icon: 'fas fa-clipboard-check' }
        ];
    }

    // 生成桌面版導航HTML
    generateDesktopNav() {
        return `
            <!-- Desktop Navigation -->
            <ul class="nav-links hidden md:flex">
                ${this.navItems.map(item => 
                    `<li><a href="${item.href}" class="nav-link">${item.text}</a></li>`
                ).join('')}
            </ul>
        `;
    }

    // 生成手機版導航HTML
    generateMobileNav() {
        return `
            <!-- Mobile Navigation Menu -->
            <div id="mobile-menu" class="nav-mobile">
                <ul class="nav-mobile-links">
                    ${this.navItems.map(item => 
                        `<li><a href="${item.href}" class="nav-mobile-link">
                            <i class="${item.icon}"></i>${item.text}
                        </a></li>`
                    ).join('')}
                </ul>
            </div>
        `;
    }

    // 生成完整的導航欄HTML
    generateFullNav() {
        return `
            <!-- Navigation -->
            <nav class="nav">
                <div class="nav-container">
                    <a href="index.html" class="nav-brand flex items-center space-x-3">
                        <i class="fas fa-leaf text-2xl text-primary-500"></i>
                        <span class="text-xl font-display font-light">身體與心靈的自由邊界</span>
                    </a>
                    
                    ${this.generateDesktopNav()}

                    <!-- Mobile menu button -->
                    <button id="mobile-menu-button" class="nav-mobile-toggle md:hidden">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>

                ${this.generateMobileNav()}
            </nav>
        `;
    }

    // 注入導航到指定元素
    injectInto(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = this.generateFullNav();
            this.initializeMobileMenu();
        }
    }

    // 初始化手機版菜單功能
    initializeMobileMenu() {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
            });

            // 點擊導航連結時關閉手機版菜單
            const mobileLinks = mobileMenu.querySelectorAll('.nav-mobile-link');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                });
            });
        }
    }

    // 更新導航項目（用於未來擴展）
    updateNavItems(newItems) {
        this.navItems = newItems;
    }

    // 添加新的導航項目
    addNavItem(item) {
        this.navItems.push(item);
    }

    // 移除導航項目
    removeNavItem(href) {
        this.navItems = this.navItems.filter(item => item.href !== href);
    }
}

// 創建全局導航實例
window.DynamicNavigationComponent = DynamicNavigationComponent;

// 自動初始化（如果頁面有導航容器）
document.addEventListener('DOMContentLoaded', function() {
    const navContainer = document.getElementById('navigation-container');
    if (navContainer) {
        const nav = new DynamicNavigationComponent();
        nav.injectInto('navigation-container');
    }
});
