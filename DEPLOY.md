# Deploy to Netlify

This project is configured to deploy the frontend as a static site to Netlify.

## Quick Deploy Steps

### Option 1: Deploy via Netlify UI (Easiest)

1. Create a free account at [netlify.com](https://www.netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Build the project locally:
   ```bash
   npm install
   vite build
   ```
4. Drag and drop the `dist/public` folder to Netlify
5. Your site is now live!

### Option 2: Deploy via GitHub (Recommended)

1. Push your code to GitHub
2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Netlify will automatically detect the settings from `netlify.toml`
6. Click "Deploy site"

The `netlify.toml` file is already configured with:
- Build command: `vite build`
- Publish directory: `dist/public`
- SPA routing support (all routes redirect to index.html)

### Option 3: Deploy via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

## Notes

- This deploys only the frontend as a static site
- No backend/API routes will be available
- Perfect for pure frontend applications or apps that use external APIs
