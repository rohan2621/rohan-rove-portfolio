/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rove: {
          cream: '#FDFAE9',
          violet: '#6A00FE',
          violetDeep: '#4400A3',
          indigo: '#22005B',
          indigoDark: '#16003A',
          footer: '#0A0028',
          yellow: '#FFC308',
          pink: '#FFABFC',
          mint: '#53E6D3',
        },
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        chunky: '6px 6px 0px 0px #22005B',
        'chunky-sm': '4px 4px 0px 0px #22005B',
        'chunky-yellow': '6px 6px 0px 0px #FFC308',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-rev': 'marqueeRev 32s linear infinite',
        'reel-bar': 'reelBar 5.5s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRev: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        reelBar: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
};
