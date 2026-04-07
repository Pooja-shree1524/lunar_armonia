export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: '#F7D6E0',
        rose: '#E8A0B4',
        mauve: '#C87BA0',
        lavender: '#EAE0F5',
        lilac: '#C3A8D1',
        sage: '#D4EAD1',
        cream: '#FDF8F4',
        'text-dark': '#3D2B3D',
        'text-mid': '#7A5C7A',
        border: '#EDD5E5',
      },
      fontFamily: {
        heading: 'Cormorant Garamond',
        body: 'DM Sans',
      },
      borderRadius: {
        'soft': '16px',
        'softer': '24px',
      },
      boxShadow: {
        'soft': '0 4px 15px rgba(61, 43, 61, 0.08)',
      }
    },
  },
  plugins: [],
}
