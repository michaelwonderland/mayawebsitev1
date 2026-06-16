/** @type {import('tailwindcss').Config} */
// Maya Insights design tokens mapped to Tailwind.
// Brand green is exposed as the `brand` palette; use `brand-DEFAULT` for CTAs.
module.exports = {
  content: ['./**/*.{html,js,jsx,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#739570', // primary CTA / accent
          600: '#5f7d5c',
          700: '#4d6749',
          tint: '#eef2ed',
        },
        ink: {
          heading: '#1d2c38',
          DEFAULT: '#121212',
          body: '#454545',
          muted: '#6c757d',
        },
        surface: {
          DEFAULT: '#ffffff',
          soft: '#f6f8f6',
          cool: '#eff2f6',
        },
        line: {
          DEFAULT: '#e7e7e8',
          strong: '#d7d7d7',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        accent: ['Nunito', 'sans-serif'],
      },
      fontSize: {
        // [size, line-height]
        xs: ['13px', '20px'],
        sm: ['14px', '22px'],
        base: ['16px', '28px'],
        h5: ['20px', '28px'],
        h4: ['28px', '37px'],
        h3: ['32px', '40px'],
        h2: ['36px', '46px'],
        h1: ['48px', '58px'],
        display: ['48px', '58px'],
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        black: '900',
      },
      letterSpacing: {
        eyebrow: '1.53px',
      },
      borderRadius: {
        sm: '3px',
        DEFAULT: '5px', // primary buttons
        card: '12px',
        pill: '9999px',
      },
      maxWidth: {
        container: '1200px',
      },
      spacing: {
        section: '96px',
        'section-sm': '64px',
        gutter: '24px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(29,44,56,0.06)',
        card: '0 1px 3px rgba(29,44,56,0.08), 0 12px 32px -12px rgba(29,44,56,0.16)',
        lg: '0 24px 60px -20px rgba(29,44,56,0.26)',
        green: '0 4px 23px -9px rgba(115,149,112,0.61)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.2,0.7,0.2,1)',
      },
    },
  },
  plugins: [],
};
