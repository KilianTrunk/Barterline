import type { Config } from 'tailwindcss';

const config: Config = {
	content: ['./src/**/*.{html,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				bg: '#05060b', // deep, rich near-black
				surface: '#101321', // main card / panel background
				'surface-subtle': '#171a28', // slightly lighter surface
				text: '#f8fafc', // primary text
				'text-muted': '#8f9bb3', // secondary text

				primary: '#32f2c3', // neon teal accent
				'primary-hover': '#1ad3a6',

				secondary: '#f973d1', // muted magenta accent
				'secondary-hover': '#f15fbf',

				border: '#272b3a', // strong border
				'border-subtle': '#1b1f2c' // hairline dividers
			}
		}
	},
	plugins: []
};

export default config;
