/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./App.tsx", "./constants.tsx", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* ── New Brand Palette ── */
        ivory:      '#FFFDF8',
        cream:      '#FFFDF8',
        beige:      '#F5EFE6',
        sand:       '#E2D5C3',
        taupe:      '#B8A898',
        'warm-gray':'#6C7A89',
        charcoal:   '#243B53',
        noir:       '#1C3450',
        gold:       '#D4B483',
        'gold-light':'#E8CC99',
        'gold-dark': '#B8944A',
        navy:       '#243B53',
        'navy-light':'#3A5575',
        'navy-dark': '#1C3450',
        champagne:  '#F7EEDA',
        sage:       '#A8BBA2',
        rose:       '#C98C8C',
        slate:      '#6C7A89',
      },
      fontFamily: {
        serif:   ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['Poppins', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':       'fadeIn 0.8s ease-out forwards',
        'fade-up':       'fadeUp 0.8s ease-out forwards',
        'slide-right':   'slideRight 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-left':    'slideLeft 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'shimmer':       'shimmer 3s linear infinite',
        'slow-zoom':     'slowZoom 30s ease-in-out infinite alternate',
        'float':         'float 6s ease-in-out infinite',
        'pulse-gold':    'pulseGold 2s ease-in-out infinite',
        'marquee':       'marquee 30s linear infinite',
        'slide-in-left': 'slideInLeft 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-in-right':'slideInRight 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
        'reveal-up':     'revealUp 1s cubic-bezier(0.16,1,0.3,1) forwards',
        'glow-pulse':    'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:       { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeUp:       { from: { opacity: '0', transform: 'translateY(40px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideRight:   { from: { transform: 'translateX(-100%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        slideLeft:    { from: { transform: 'translateX(100%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        shimmer:      { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        slowZoom:     { from: { transform: 'scale(1)' }, to: { transform: 'scale(1.1)' } },
        float:        { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-20px)' } },
        pulseGold:    { '0%,100%': { boxShadow: '0 0 0 0 rgba(212,180,131,0.4)' }, '50%': { boxShadow: '0 0 0 12px rgba(212,180,131,0)' } },
        marquee:      { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        slideInLeft:  { from: { opacity: '0', transform: 'translateX(-50px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideInRight: { from: { opacity: '0', transform: 'translateX(50px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        revealUp:     { from: { opacity: '0', transform: 'translateY(60px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        glowPulse:    { '0%,100%': { opacity: '0.6' }, '50%': { opacity: '1' } },
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        'luxury-sm': '0 4px 20px rgba(36,59,83,0.08)',
        'luxury':    '0 8px 40px rgba(36,59,83,0.12)',
        'luxury-lg': '0 20px 60px rgba(36,59,83,0.16)',
        'gold-glow': '0 0 30px rgba(212,180,131,0.25)',
        'navy-glow': '0 0 30px rgba(36,59,83,0.2)',
      },
    }
  }
};
