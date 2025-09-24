/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./**/*.js"
  ],
  theme: {
    extend: {
      // 字體系統
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'accent': ['Cormorant Garamond', 'serif'],
      },
      
      // 文青色彩系統
      colors: {
        primary: {
          50: '#faf8f5',
          100: '#f5f1eb',
          200: '#ede7dc',
          300: '#d4c4a8',
          400: '#a68b5b',
          500: '#8b7355',  // 主色 - 咖啡色
          600: '#6b5b47',  // 主色深色
          700: '#5d4e37',
          800: '#3c2e26',
          900: '#2a1f1a',
        },
        secondary: {
          50: '#f0f4ed',
          100: '#e1e9db',
          200: '#c3d3b7',
          300: '#a5bd93',
          400: '#87a76f',
          500: '#6b8e5a',  // 次要色 - 森林綠
          600: '#556b2f',  // 深綠色
          700: '#3f4a23',
          800: '#2a3217',
          900: '#151a0c',
        },
        accent: {
          50: '#f0f8f0',
          100: '#e1f1e1',
          200: '#c3e3c3',
          300: '#a5d5a5',
          400: '#87c787',
          500: '#8fbc8f',  // 強調色 - 淺綠色
          600: '#6b8e5a',
          700: '#4f6a3f',
          800: '#33462a',
          900: '#172215',
        },
        // 語義化顏色
        background: {
          primary: '#faf8f5',    // 米白色
          secondary: '#f5f1eb',  // 淺米色
          tertiary: '#ede7dc',   // 暖米色
          card: '#ffffff',       // 純白色
          'card-hover': '#f9f6f0', // 卡片懸停
        },
        text: {
          primary: '#3c2e26',    // 深咖啡色
          secondary: '#5d4e37',  // 中咖啡色
          muted: '#8b7355',      // 咖啡色
          accent: '#6b8e5a',     // 森林綠
        }
      },
      
      // 間距系統
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      // 字體大小
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.7rem' }],
        'lg': ['1.125rem', { lineHeight: '1.8rem' }],
        'xl': ['1.25rem', { lineHeight: '1.8rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem', { lineHeight: '1.1' }],
        '9xl': ['8rem', { lineHeight: '1.1' }],
      },
      
      // 圓角
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      
      // 陰影
      boxShadow: {
        'glow': '0 0 20px rgba(139, 115, 85, 0.2)',
        'glow-lg': '0 0 30px rgba(139, 115, 85, 0.3)',
        'inner-glow': 'inset 0 0 20px rgba(139, 115, 85, 0.1)',
        'soft': '0 4px 15px rgba(139, 115, 85, 0.1)',
        'soft-lg': '0 8px 30px rgba(139, 115, 85, 0.15)',
      },
      
      // 動畫
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-left': 'fadeInLeft 0.6s ease-out',
        'fade-in-right': 'fadeInRight 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      
      // 關鍵幀
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        fadeInLeft: {
          '0%': {
            opacity: '0',
            transform: 'translateX(-30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        fadeInRight: {
          '0%': {
            opacity: '0',
            transform: 'translateX(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-20px)',
          },
        },
        glow: {
          '0%': {
            boxShadow: '0 0 20px rgba(139, 115, 85, 0.2)',
          },
          '100%': {
            boxShadow: '0 0 30px rgba(139, 115, 85, 0.4)',
          },
        },
      },
      
      // 背景圖片
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%238b7355\" fill-opacity=\"0.1\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
      },
      
      // 過渡
      transitionDuration: {
        '0': '0ms',
        '75': '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
        '700': '700ms',
        '1000': '1000ms',
      },
      
      // 變換
      transformOrigin: {
        'center': 'center',
        'top': 'top',
        'bottom': 'bottom',
        'left': 'left',
        'right': 'right',
      },
      
      // 過濾器
      backdropBlur: {
        'xs': '2px',
      },
      
      // 漸變停止點
      gradientColorStops: {
        'primary-start': '#8b7355',
        'primary-end': '#6b8e5a',
        'accent-start': '#8fbc8f',
        'accent-end': '#6b8e5a',
      },
    },
  },
  plugins: [
    // 自定義插件
    function({ addUtilities, addComponents, theme }) {
      // 添加自定義工具類
      addUtilities({
        '.text-gradient': {
          'background': 'linear-gradient(135deg, #8b7355, #6b8e5a)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.bg-gradient-primary': {
          'background': 'linear-gradient(135deg, #8b7355, #6b8e5a)',
        },
        '.bg-gradient-accent': {
          'background': 'linear-gradient(135deg, #8fbc8f, #6b8e5a)',
        },
        '.glass': {
          'background': 'rgba(250, 248, 245, 0.8)',
          'backdrop-filter': 'blur(10px)',
          'border': '1px solid rgba(139, 115, 85, 0.2)',
        },
        '.hover-lift': {
          'transition': 'all 0.3s ease-in-out',
          '&:hover': {
            'transform': 'translateY(-4px)',
            'box-shadow': '0 8px 30px rgba(139, 115, 85, 0.15)',
          },
        },
        '.hover-glow': {
          'transition': 'all 0.3s ease-in-out',
          '&:hover': {
            'box-shadow': '0 0 20px rgba(139, 115, 85, 0.2)',
          },
        },
      });
      
      // 添加自定義組件
      addComponents({
        '.btn': {
          'display': 'inline-flex',
          'align-items': 'center',
          'justify-content': 'center',
          'padding': '0.75rem 1.5rem',
          'border-radius': '0.75rem',
          'font-weight': '600',
          'text-decoration': 'none',
          'transition': 'all 0.3s ease-in-out',
          'cursor': 'pointer',
          'border': 'none',
          'font-size': '1rem',
        },
        '.btn-primary': {
          'background': 'linear-gradient(135deg, #8b7355, #6b8e5a)',
          'color': '#faf8f5',
          '&:hover': {
            'background': 'linear-gradient(135deg, #6b8e5a, #8fbc8f)',
            'transform': 'translateY(-2px)',
            'box-shadow': '0 8px 25px rgba(139, 115, 85, 0.2)',
          },
        },
        '.btn-secondary': {
          'background': 'transparent',
          'color': '#8b7355',
          'border': '2px solid #8b7355',
          '&:hover': {
            'background': '#8b7355',
            'color': '#faf8f5',
            'transform': 'translateY(-2px)',
            'box-shadow': '0 8px 25px rgba(139, 115, 85, 0.2)',
          },
        },
        '.card': {
          'background-color': '#ffffff',
          'border-radius': '1rem',
          'padding': '2rem',
          'transition': 'all 0.3s ease-in-out',
          'border': '1px solid #e8ddd1',
          'box-shadow': '0 4px 15px rgba(139, 115, 85, 0.05)',
          '&:hover': {
            'background-color': '#f9f6f0',
            'transform': 'translateY(-4px)',
            'box-shadow': '0 8px 30px rgba(139, 115, 85, 0.15)',
            'border-color': '#d4c4a8',
          },
        },
        '.badge': {
          'display': 'inline-flex',
          'align-items': 'center',
          'padding': '0.5rem 1rem',
          'border-radius': '9999px',
          'font-size': '0.875rem',
          'font-weight': '600',
          'text-transform': 'uppercase',
          'letter-spacing': '0.05em',
        },
        '.badge-primary': {
          'background-color': '#8b7355',
          'color': '#faf8f5',
        },
        '.badge-secondary': {
          'background-color': '#6b8e5a',
          'color': '#faf8f5',
        },
      });
    }
  ],
}