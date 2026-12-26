export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#17152b',
          dark: '#0f0e1c',
          card: '#232039',
          surface: '#25213f',
          elevated: '#2e2a58',
          deep: '#0d0c1b',
        },
        limebrand: {
          DEFAULT: '#a8e10c',
          bright: '#d6ff5c',
          glow: '#e4ff94',
          soft: '#dfe9c4',
          deep: '#5c8209',
          forest: '#4f6b00',
        },
        cream: '#f3efe6',
        muted: {
          dark: '#c9c6da',
          light: '#4a4763',
        },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        lime: '-6px 6px 0 #a8e10c',
        'lime-sm': '-4px 4px 0 #a8e10c',
        'lime-lg': '-12px 12px 0 #a8e10c',
        'tactile-lime': '0 4px 0 #5c8209',
        'tactile-lime-hover': '0 6px 0 #5c8209',
        'tactile-navy': '0 8px 0 #0d0c1b, 0 24px 40px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
};
