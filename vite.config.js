import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/20260522/'  // ← ⚠️ 這裡改成了你的專案名稱，前後記得加斜線！
})