// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Frontend Architecture',
			sidebar: [
				{ label: 'Foundations', slug: 'foundations' },
				{ label: 'Monoliths', slug: 'monoliths' },
				{ label: 'Monorepos', slug: 'monorepos' },
				{ label: 'Micro-Frontends', slug: 'micro-frontends' },
			],
		}),
	],
});
