import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { nodePolyfills } from "vite-plugin-node-polyfills";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        nodePolyfills({
            include: [
                "path",
                "fs",
                "url"
            ]
        }),
        vueDevTools(),
    ],
    esbuild: {

        // Ensure decorators are supported
        target: 'es2022',

    },

    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            'source-map-js': fileURLToPath(new URL('./src/shims/source-map-js.js', import.meta.url))
        },
    }
})
