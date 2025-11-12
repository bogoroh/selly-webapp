/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        aeonik: ['var(--font-aeonik)', 'sans-serif'],
      },

      // Info Card Icon Styles (for theming) - verify if used
      infoCardIcon: {
        background: 'linear-gradient(180deg, rgba(245, 252, 255, 0) 0%, rgba(245, 252, 255, 0.12) 100%)',
        borderGradient: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 100%)',
      },

      // Colors are now defined in globals.css using Tailwind v4 CSS variables pattern

      // Custom box shadows
      boxShadow: {
        'glass': '0px 0px 0px 1px rgba(255, 255, 255, 0.06)',
        'glass-strong': '0px 0px 0px 1px rgba(255, 255, 255, 0.15), 0px 4px 12px -5px rgba(0, 0, 0, 0.66)',
        'card': '-10px 0px 44px 0px rgba(0, 0, 0, 0.1)',
        'card-strong': '0px 1px 2px 0px rgba(82, 88, 102, 0.75), 0px 14px 12px -5px rgba(0, 0, 0, 0.75), inset 0px -3px 13px -12px rgba(0, 0, 0, 1)',
        'input': '0px 4px 4px 0px rgba(0, 0, 0, 0.25), inset 0px -4px 14px 0px rgba(255, 255, 255, 0.1)',
        'button': '0px 0px 0px 1px rgba(0, 0, 0, 0.24), 0px 8px 13px -5px rgba(0, 0, 0, 0.8)',
        'pricing-card': '0px 5.21px 5.21px 0px rgba(0, 0, 0, 0.25), inset 0px -5.21px 18.24px 0px rgba(255, 255, 255, 0.1)',
        'upgrade-badge': '0px 0px 0px 1px rgba(0, 0, 0, 0.24), 0px 8px 13px -5px rgba(0, 0, 0, 0.8)',
        'separator': '0px 1.11px 2px 0px rgba(248, 249, 249, 0.12)',
        'profile-dropdown': '0px 38.79px 34.36px -15.52px rgba(0, 0, 0, 0.15), 0px 1.11px 2.22px 0px rgba(82, 88, 102, 0.06), 0px 0px 15.52px -9.97px rgba(0, 0, 0, 0.15) inset, 0px 21.11px 22.22px -10px rgba(0, 0, 0, 0.66)',
        'badge': '0px -1px 2px 0px rgba(255, 255, 255, 0.15) inset, 0px 1px 2px 0px rgba(255, 255, 255, 0.15) inset, 0px 0px 0px 1px rgba(179, 182, 187, 0.1), 0px 4px 4px -2px rgba(0, 0, 0, 0.35)',
        'toggle-track': '0px 3.02px 4.02px 0px rgba(15, 15, 16, 0.57) inset',
        'toggle-thumb': '0px 2.01px 4.02px 0px rgba(22, 38, 100, 0.08)',
        'icon-button': '0px 0px 0px 1.5px #0000003D, 0px 4px 12px -5px #000000A8',
        'dashboard-card': '0px 1px 2px 0px rgba(82, 88, 102, 0.06)',
        'dashboard-child': '0px 0px 1px 1.5px #00000040',
        'info-card-icon': '0px 0px 0px 2.5px rgba(0, 0, 0, 0.3), 0px 4px 6px -5px rgba(255, 255, 255, 0.66), 0px 7px 6px -5px rgba(0, 0, 0, 0.66)',
        'time-filter': '0px 0px 0px 1px rgba(255, 255, 255, 0.13), 0px 2px 2px 0px rgba(7, 29, 46, 0.06)',
        // table shadows
        'table-top-icon': '0px 0px 0px 2.5px rgba(0, 0, 0, 0.3), 0px 4px 6px -5px rgba(255, 255, 255, 0.66), 0px 7px 6px -5px rgba(0, 0, 0, 0.66)',
        'table-top-icon-inner': '0px 1px 1px 0px rgba(0, 0, 0, 0.22) inset',
        'table-checkbox': '0px 1px 2px 0px rgba(82, 88, 102, 0.06)',
        'action-button': '0px 0px 0px 1px rgba(255, 255, 255, 0.15), 0px 4px 12px -5px rgba(0, 0, 0, 0.66)',
        'marketplace-button': '0px 0px 0px 1px rgba(7, 29, 46, 0.09), 0px 2px 2px 0px rgba(7, 29, 46, 0.06)',
        'primary-button-dashboard': '0px 1px 0.5px 0.5px rgba(255, 255, 255, 0.44) inset, 0px 2px 2px 0px rgba(7, 29, 46, 0.06)',
        'dropdown': '0px 28.79px 34.36px -15.52px rgba(0, 0, 0, 0.5), 0px 1.11px 2.22px 0px rgba(82, 88, 102, 0.06), 0px 0px 15.52px -9.97px rgba(0, 0, 0, 0.15) inset',
        'modal-input': '0px 0px 0px 1px #FFFFFF17, 0px 2px 2px 0px #071D2E0F',
        'modal-primary-button': '0px 4px 12px -5px #000000A8',
        'modal-upload': '0px 2px 2px 0px #071D2E0F',
        'time-filter': '0px 0px 0px 1px rgba(255, 255, 255, 0.13), 0px 2px 2px 0px rgba(7, 29, 46, 0.06)',
      },

      // Backdrop blur utilities
      backdropBlur: {
        'glass': '44px',
        'strong': '113px',
        'light': '13px',
        'pricing': '57.31px',
      },

      // Background image gradients for borders
      backgroundImage: {
        'border-gradient-free': 'linear-gradient(180.51deg, rgba(255, 255, 255, 0.2) 0.44%, rgba(255, 255, 255, 0) 113.33%), linear-gradient(0deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.09))',
        'border-gradient-paid': 'linear-gradient(180.51deg, rgba(255, 255, 255, 0.2) 0.44%, rgba(255, 255, 255, 0) 113.33%), linear-gradient(0deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.09)), linear-gradient(337.93deg, rgba(79, 135, 232, 0) 77.18%, #4F87E8 91.84%)',
        'pricing-card': 'linear-gradient(0deg, rgba(17, 19, 39, 0.22), rgba(17, 19, 39, 0.22)), linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)',
        'upgrade-badge': 'linear-gradient(180deg, rgba(245, 248, 255, 0.08) 0%, rgba(245, 248, 255, 0) 100%)',
        'upgrade-badge-border': 'linear-gradient(154.79deg, rgba(153, 153, 153, 0.19) -46.42%, rgba(255, 255, 255, 0) 78.01%)',
        'icon-button-overly': 'linear-gradient(0deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)), linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 330.26%)',
        'info-card-icon': 'linear-gradient(180deg, rgba(245, 252, 255, 0) 0%, rgba(245, 252, 255, 0.12) 100%)',
        'info-card-icon-border': 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 100%)',
        'time-filter': 'linear-gradient(0deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.08)), linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 330.26%)',
        'table-top-icon': 'linear-gradient(180deg, rgba(245, 252, 255, 0) 0%, rgba(245, 252, 255, 0.12) 100%)',
        'table-top-icon-border': 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 100%)',
        'primary-button-dashboard': 'linear-gradient(0deg, #1787BF, #1787BF), radial-gradient(100% 100% at 50% 0%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 100%)',
        'modal-primary-button': 'linear-gradient(0deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)), linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 330.26%)',
      },
    },
  },
  plugins: [],
}
