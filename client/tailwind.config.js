/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'outline-variant': '#c4c6cf',
        'on-surface-variant': '#44474e',
        tertiary: '#192228',
        'surface-container-low': '#f4f3f7',
        'secondary-fixed-dim': '#ffb785',
        'on-background': '#1a1b1e',
        'on-tertiary': '#ffffff',
        'on-error': '#ffffff',
        'surface-dim': '#dad9dd',
        'primary-container': '#1b365d',
        'on-secondary-container': '#5d2c00',
        background: '#faf9fd',
        'surface-container-high': '#e9e7eb',
        'on-secondary': '#ffffff',
        'on-tertiary-fixed': '#141d23',
        primary: '#002046',
        'inverse-primary': '#aec7f7',
        'inverse-on-surface': '#f1f0f4',
        'secondary-container': '#fd8100',
        'error-container': '#ffdad6',
        'surface-tint': '#465f88',
        'inverse-surface': '#2f3033',
        outline: '#74777f',
        'on-tertiary-container': '#97a0a8',
        'secondary-fixed': '#ffdcc6',
        secondary: '#954a00',
        'surface-container-lowest': '#ffffff',
        'on-secondary-fixed': '#301400',
        error: '#ba1a1a',
        'surface-container': '#efedf1',
        surface: '#faf9fd',
        'tertiary-fixed-dim': '#bfc8d0',
        'surface-container-highest': '#e3e2e6',
        'surface-variant': '#e3e2e6',
        'on-surface': '#1a1b1e',
        'on-secondary-fixed-variant': '#723700',
        'on-primary-fixed-variant': '#2e476f',
        'on-primary-container': '#87a0cd',
        'on-tertiary-fixed-variant': '#3f484f',
        'on-primary-fixed': '#001b3d',
        'primary-fixed': '#d6e3ff',
        'tertiary-fixed': '#dbe4ed',
        'on-error-container': '#93000a',
        'primary-fixed-dim': '#aec7f7',
        'tertiary-container': '#2e373e',
        'on-primary': '#ffffff',
        'surface-bright': '#faf9fd'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  plugins: []
}
