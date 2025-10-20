import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';



// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // listen on all addresses so other devices on the LAN can reach the dev server
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    // configure HMR to use the machine's LAN IP so Hot Module Replacement works from other devices
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
