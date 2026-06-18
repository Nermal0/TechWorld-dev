import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		// Разрешаем любые хосты (удобно для демо, но не для продакшена)
		allowedHosts: true 
	}
});