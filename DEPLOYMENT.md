# Deployment Guide

## Firebase Hosting Deployment

### Prerequisites
- Firebase account
- Firebase CLI installed (`npm install -g firebase-tools`)
- Project built (`npm run build`)

### Step-by-Step Deployment

1. **Login to Firebase**
   ```bash
   firebase login
   ```

2. **Initialize Firebase (First time only)**
   ```bash
   firebase init
   ```
   
   Select:
   - ✅ Firestore
   - ✅ Hosting
   
   Choose options:
   - Use existing project or create new
   - Firestore rules file: `firestore.rules`
   - Firestore indexes file: `firestore.indexes.json`
   - Public directory: `dist`
   - Configure as SPA: `Yes`
   - Set up automatic builds: `No`

3. **Build the Application**
   ```bash
   npm run build
   ```

4. **Deploy**
   ```bash
   firebase deploy
   ```

5. **Your app will be live at:**
   ```
   https://your-project-id.web.app
   ```

### Environment Variables for Production

Update your `.env` before building:
```env
VITE_USE_FIREBASE=true
VITE_FIREBASE_API_KEY=your-actual-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
```

### Quick Deploy Script

Create a `deploy.sh` script:
```bash
#!/bin/bash
echo "Building application..."
npm run build

echo "Deploying to Firebase..."
firebase deploy

echo "Deployment complete!"
echo "Your app is live at https://your-project-id.web.app"
```

Make it executable:
```bash
chmod +x deploy.sh
./deploy.sh
```

---

## Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set Environment Variables**
   ```bash
   vercel env add VITE_USE_FIREBASE
   vercel env add VITE_FIREBASE_API_KEY
   # ... add all other variables
   ```

4. **Redeploy with Env Variables**
   ```bash
   vercel --prod
   ```

---

## Netlify Deployment

### Option 1: Drag & Drop
1. Build the project: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder

### Option 2: Git Integration
1. Push code to GitHub
2. Connect repository in Netlify
3. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables in Netlify dashboard

### Option 3: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify init
npm run build
netlify deploy --prod
```

---

## GitHub Pages Deployment

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/lead-genius-ai",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/lead-genius-ai/',
     // ... other config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

---

## Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine as build
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/conf.d/default.conf
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Create nginx.conf**
   ```nginx
   server {
     listen 80;
     server_name localhost;
     root /usr/share/nginx/html;
     index index.html;

     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```

3. **Build and Run**
   ```bash
   docker build -t lead-genius-ai .
   docker run -p 80:80 lead-genius-ai
   ```

---

## AWS S3 + CloudFront

1. **Build**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   - Enable static website hosting
   - Upload `dist/` contents

3. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Default root object: `index.html`
   - Error pages: 404 → /index.html (for SPA routing)

4. **Deploy Updates**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name/
   aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
   ```

---

## Post-Deployment Checklist

- [ ] Verify all environment variables are set
- [ ] Test Firebase connection (if enabled)
- [ ] Check all routes work correctly
- [ ] Test data import functionality
- [ ] Verify charts and visualizations render
- [ ] Test on mobile devices
- [ ] Check browser console for errors
- [ ] Verify SSL certificate
- [ ] Test performance with Lighthouse
- [ ] Set up monitoring and analytics

---

## Troubleshooting

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm run build -- --no-cache`

### Firebase Connection Issues
- Verify environment variables
- Check Firebase console for service status
- Review Firestore security rules

### Routing Issues
- Ensure SPA redirect rules are configured
- Check base URL in vite.config.ts

### Performance Issues
- Enable gzip compression
- Use CDN for static assets
- Optimize images
- Enable caching headers

---

## Monitoring & Analytics

### Firebase Analytics
Already integrated! Just enable in Firebase Console.

### Google Analytics
Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry Error Tracking
```bash
npm install @sentry/react
```

Configure in `main.tsx`:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.MODE,
});
```
