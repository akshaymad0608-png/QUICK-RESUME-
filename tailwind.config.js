/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Gallery" palette — near-black ink, violet accent, clean white page (portfolio-gallery look).
        // Same class names as every earlier system (bg-pine, text-ink, text-seal)
        // so changing what a name POINTS TO restyles the whole site from here;
        // renaming them would mean editing every component for nothing.
        // src/index.css carries the same values as CSS variables — the two must
        // move together.
        paper: '#FFFFFF',
        card: '#FFFFFF',
        ink: '#0D0C22',
        'ink-soft': '#3D3D4E',
        pine: '#0D0C22',
        'pine-deep': '#2A2940',
        'pine-tint': '#F3F3F4',
        seal: '#8B6CFF',
        // Gold is a mid tone: it clears 4.5:1 against ink but only ~2.5:1
        // against white. seal is for dark surfaces, seal-deep for light ones.
        'seal-deep': '#5B3DF5',
        'seal-tint': '#F0ECFF',
        mist: '#6E6D7A',
        line: '#E7E7E9',
        'ink-muted': '#A8A7B8', // muted text on dark bg-ink surfaces only

        /* Back-compat aliases */
        primary: '#0D0C22',
        'primary-hover': '#2A2940',
        'primary-light': '#F3F3F4',
        accent: '#8B6CFF',
        'bg-page': '#FFFFFF',
        page: '#FFFFFF',
        'bg-surface': '#FFFFFF',
        surface: '#FFFFFF',
        'text-heading': '#0D0C22',
        heading: '#0D0C22',
        'text-body': '#3D3D4E',
        body: '#3D3D4E',
        'text-muted': '#6E6D7A',
        muted: '#6E6D7A',
        border: '#E7E7E9',
        success: '#0D0C22',
        'success-light': '#F3F3F4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        // Tighter and softer than before, and tinted navy rather than neutral
        // black: a wide grey blur is what makes a card look cheap.
        card: '0 1px 2px rgba(13,12,34,.04), 0 10px 28px -16px rgba(13,12,34,.10)',
        lift: '0 2px 6px rgba(13,12,34,.05), 0 26px 50px -22px rgba(13,12,34,.22)',
        hair: '0 0 0 1px rgba(13,12,34,.06)',
      },
      borderRadius: {
        // Gallery look: soft, generously rounded cards; pill buttons.
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
}
