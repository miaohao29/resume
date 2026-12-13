import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  // GitHub Pages 项目页部署在 /resume/ 子路径下，构建时必须带上前缀。
  // 若改为自定义域名（根路径部署），把这里改成 '/' 即可。
  base: command === 'build' ? '/resume/' : '/',
  plugins: [react()],
  build: { target: 'es2020', minify: 'oxc', sourcemap: false },
}))
