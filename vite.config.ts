import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // 配置 /api 代理到后端服务
      '/api': {
        target: 'http://localhost:3001',  // 后端服务地址
        changeOrigin: true,               // 允许跨域
        secure: false,                    // 不验证 HTTPS 证书
        // rewrite: (path) => path.replace(/^\/api/, '/api'), // 可选：重写路径
      },
    },
  },
})
