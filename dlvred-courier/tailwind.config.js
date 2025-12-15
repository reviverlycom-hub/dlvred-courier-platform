/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: {
				DEFAULT: '1.25rem',
				lg: '2.5rem',
			},
			screens: {
				sm: '100%',
				md: '748px',
				lg: '1004px',
				xl: '1260px',
			},
		},
		extend: {
			colors: {
				gradient: {
					pickup: '#4ade80',
					transit: '#10b981',
					delivery: '#dc2626',
				},
				neutral: {
					50: '#fafafa',
					100: '#f5f5f5',
					200: '#e5e5e5',
					600: '#525252',
					900: '#171717',
					white: '#ffffff',
				},
				status: {
					success: '#10b981',
					warning: '#f59e0b',
					error: '#dc2626',
					info: '#3b82f6',
				},
			},
			fontFamily: {
				sans: ['Inter', 'Helvetica Neue', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono', 'Monaco', 'monospace'],
			},
			fontSize: {
				hero: ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
				xl: ['2.25rem', { lineHeight: '1.2', fontWeight: '600' }],
				lg: ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
				base: ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
				sm: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
				xs: ['0.75rem', { lineHeight: '1.4', fontWeight: '500' }],
			},
			spacing: {
				xs: '0.5rem',
				sm: '0.75rem',
				base: '1rem',
				md: '1.5rem',
				lg: '2rem',
				xl: '3rem',
				'2xl': '4rem',
				'3xl': '6rem',
			},
			borderRadius: {
				sm: '0.5rem',
				base: '0.75rem',
				lg: '1rem',
				full: '9999px',
			},
			boxShadow: {
				sm: '0 1px 3px rgb(0 0 0 / 0.1)',
				card: '0 4px 12px rgb(0 0 0 / 0.08)',
				'card-hover': '0 8px 24px rgb(0 0 0 / 0.12)',
				modal: '0 20px 40px rgb(0 0 0 / 0.15)',
			},
			transitionDuration: {
				fast: '150ms',
				base: '250ms',
				slow: '400ms',
			},
			transitionTimingFunction: {
				smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
				bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
			},
			keyframes: {
				'gradient-x': {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
				},
			},
			animation: {
				'gradient-x': 'gradient-x 3s ease infinite',
			},
			backgroundImage: {
				'gradient-journey': 'linear-gradient(135deg, #4ade80 0%, #dc2626 100%)',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}