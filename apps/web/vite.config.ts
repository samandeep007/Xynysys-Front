import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins:[react()],
  resolve:{
    // React must be a singleton. Motion's internal packages should resolve
    // from framer-motion itself instead of being forced to the workspace root.
    dedupe:['react','react-dom']
  },
  optimizeDeps:{
    force:true,
    include:[
      'react',
      'react-dom',
      'react/jsx-runtime',
      'react-router-dom',
      'framer-motion'
    ]
  },
  build:{
    sourcemap:true,
    rollupOptions:{
      output:{
        manualChunks:{
          react:['react','react-dom','react-router-dom'],
          motion:['framer-motion','gsap'],
          three:['three','@react-three/fiber']
        }
      }
    }
  },
  server:{port:5173}
});
