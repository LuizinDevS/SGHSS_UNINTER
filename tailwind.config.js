/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,ts,tsx,jsx}", "./components/**/*.{html,js,ts,tsx,jsx}"],
  theme: {
    extend: {
      fontSize: {
        'base': '14px',
      },
      fontWeight: {
        'medium': '500',
        'normal': '400',
      },
      borderRadius: {
        'DEFAULT': '0.625rem',
      },
      colors: {
        background: '#ffffff',
        foreground: 'oklch(0.145 0 0)',
        card: {
          DEFAULT: '#ffffff',
          foreground: 'oklch(0.145 0 0)',
        },
        popover: {
          DEFAULT: 'oklch(1 0 0)',
          foreground: 'oklch(0.145 0 0)',
        },
        primary: {
          DEFAULT: '#030213',
          foreground: 'oklch(1 0 0)',
        },
        secondary: {
          DEFAULT: 'oklch(0.95 0.0058 264.53)',
          foreground: '#030213',
        },
        muted: {
          DEFAULT: '#ececf0',
          foreground: '#717182',
        },
        accent: {
          DEFAULT: '#e9ebef',
          foreground: '#030213',
        },
        destructive: {
          DEFAULT: '#d4183d',
          foreground: '#ffffff',
        },
        border: 'rgba(0, 0, 0, 0.1)',
        input: {
          DEFAULT: 'transparent',
          background: '#f3f3f5',
        },
        switch: {
          background: '#cbced4',
        },
        ring: 'oklch(0.708 0 0)',
        chart: {
          1: 'oklch(0.646 0.222 41.116)',
          2: 'oklch(0.6 0.118 184.704)',
          3: 'oklch(0.398 0.07 227.392)',
          4: 'oklch(0.828 0.189 84.429)',
          5: 'oklch(0.769 0.188 70.08)',
        },
        sidebar: {
          DEFAULT: 'oklch(0.985 0 0)',
          foreground: 'oklch(0.145 0 0)',
          primary: '#030213',
          'primary-foreground': 'oklch(0.985 0 0)',
          accent: 'oklch(0.97 0 0)',
          'accent-foreground': 'oklch(0.205 0 0)',
          border: 'oklch(0.922 0 0)',
          ring: 'oklch(0.708 0 0)',
        },
      },
    },
  },
  plugins: [],
}