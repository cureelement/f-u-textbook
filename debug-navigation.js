// 調試版導航組件 - 添加更多日誌
class NavigationComponent {
    constructor() {
        console.log('NavigationComponent: 構造函數被調用');
        this.navItems = [
            { href: 'index.html#philosophy', text: '哲學框架', icon: 'fas fa-brain' },
            { href: 'index.html#science', text: '科學探索', icon: 'fas fa-flask' },
            { href: 'index.html#culture', text: '文化歷史', icon: 'fas fa-globe' },
            { href: 'index.html#practice', text: '生活實踐', icon: 'fas fa-heart' },
            { href: 'article17.html', text: '情趣變態玩法', icon: 'fas fa-mask' },
            { href: 'quiz.html', text: '自我測驗', icon: 'fas fa-clipboard-check' }
        ];
        console.log('NavigationComponent: navItems 設置完成', this.navItems);
    }

    // 生成桌面版導航HTML
    generateDesktopNav() {
        console.log('NavigationComponent: 生成桌面版導航');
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
        console.log('NavigationComponent: 生成手機版導航');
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
        console.log('NavigationComponent: 生成完整導航');
        const fullNav = `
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
        console.log('NavigationComponent: 完整導航HTML', fullNav);
        return fullNav;
    }

    // 注入導航到指定元素
    injectInto(elementId) {
        console.log('NavigationComponent: 嘗試注入到元素', elementId);
        const element = document.getElementById(elementId);
        if (element) {
            console.log('NavigationComponent: 找到目標元素', element);
            const navHTML = this.generateFullNav();
            element.innerHTML = navHTML;
            console.log('NavigationComponent: 導航HTML已注入');
            this.initializeMobileMenu();
        } else {
            console.error('NavigationComponent: 找不到目標元素', elementId);
        }
    }

    // 初始化手機版菜單功能
    initializeMobileMenu() {
        console.log('NavigationComponent: 初始化手機版菜單');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            console.log('NavigationComponent: 找到手機版菜單元素');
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
        } else {
            console.error('NavigationComponent: 找不到手機版菜單元素');
        }
    }
}

// 創建全局導航實例
window.NavigationComponent = NavigationComponent;

// 自動初始化（如果頁面有導航容器）
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded: 頁面載入完成');
    const navContainer = document.getElementById('navigation-container');
    console.log('DOMContentLoaded: 導航容器', navContainer);
    if (navContainer) {
        console.log('DOMContentLoaded: 開始創建導航組件');
        const nav = new NavigationComponent();
        nav.injectInto('navigation-container');
        console.log('DOMContentLoaded: 導航組件創建完成');
    } else {
        console.error('DOMContentLoaded: 找不到導航容器');
    }
});
