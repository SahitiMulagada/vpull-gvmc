/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-pattern': `
          linear-gradient(135deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%),
          linear-gradient(225deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%),
          linear-gradient(45deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%),
          linear-gradient(315deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%)
        `,
      },
      backgroundSize: {
        'pattern': '20px 20px',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      },
      colors: {
        // Default theme
        'primary-default': '#1a5fb4',
        'secondary-default': '#62a0ea',
        'accent-default': '#99c1f1',
        'header-text-default': '#ffffff',
        
        // Nature theme
        'primary-nature': '#2ec27e',
        'secondary-nature': '#57e389',
        'accent-nature': '#8ff0a4',
        'header-text-nature': '#ffffff',
        
        // Ocean theme
        'primary-ocean': '#1c71d8',
        'secondary-ocean': '#3584e4',
        'accent-ocean': '#62a0ea',
        'header-text-ocean': '#ffffff',

        // TDP theme
        'primary-tdp': '#ffcc00',
        'secondary-tdp': '#800000',
        'accent-tdp': '#ffdb4d',
        'header-text-tdp': '#272793',

        // BJP theme
        'primary-bjp': '#ff9933',
        'secondary-bjp': '#138808',
        'accent-bjp': '#ff8c1a',
        'header-text-bjp': '#ffffff',
        
        // Janasena theme
        'primary-janasena': '#FF0000',
        'secondary-janasena': '#ffffff',
        'accent-janasena': '#ff3333',
        'header-text-janasena': '#ffffff',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
