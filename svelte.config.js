import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
    preprocess: vitePreprocess(),
    compilerOptions: {
        runes: true
    },
    kit: {
        adapter: adapter({
            precompress: false
        }),
        csrf: {
            checkOrigin: false
            // trustedOrigins: [
            //     'http://127.0.0.1:3000',
            //     'http://localhost:3000',
            //     'http://0.0.0.0:3000'
            // ]
        }
    }
};

export default config;