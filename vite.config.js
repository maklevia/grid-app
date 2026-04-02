import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    root: './',
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                gameOfLife: resolve(__dirname, 'game-of-life/index.html'),
                dfsMazeSearch: resolve(__dirname, 'dfs-maze-search/index.html'),
                bfsMazeSearch: resolve(__dirname, 'bfs-maze-search/index.html'),
            },
        },
    },
})