import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import fs from 'fs';

// Custom plugin to serve the dataset images without needing junctions
const serveDatasetPlugin = () => ({
  name: 'serve-dataset',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url || '';
      if (url.startsWith('/Original-Dataset/') || url.startsWith('/CyAUG-Dataset/')) {
        const filePath = path.resolve(__dirname, '..', url.slice(1));
        if (fs.existsSync(filePath)) {
          res.setHeader('Content-Type', 'image/jpeg');
          res.end(fs.readFileSync(filePath));
          return;
        }
      }
      next();
    });
  }
});

export default defineConfig({
  plugins: [react(), serveDatasetPlugin()],
  server: {
    fs: {
      allow: ['..']
    }
  }
});
