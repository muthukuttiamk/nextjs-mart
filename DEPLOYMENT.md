# Deployment Guide - AtoZ Mart Next.js

## Prerequisites

- Node.js >= 20.9.0
- Git repository
- Vercel account (recommended) or other hosting platform

## Deployment to Vercel (Recommended)

### Method 1: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### Method 2: GitHub Integration

1. Push your code to GitHub:
```bash
git add .
git commit -m "Ready for deployment"
git push origin feature/nextjs-migration
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `nextjs-app`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

6. Add Environment Variables:
```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210
NEXT_PUBLIC_SUPPORT_EMAIL=support@atozmart.com
NEXT_PUBLIC_SUPPORT_PHONE=+919876543210
```

7. Click "Deploy"

### Post-Deployment

1. **Custom Domain** (Optional):
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

2. **Environment Variables**:
   - Update `NEXT_PUBLIC_SITE_URL` to your production domain
   - Add analytics IDs if needed

3. **Test Deployment**:
   - Visit your deployed URL
   - Test all pages (home, products, categories, cart, wishlist)
   - Verify SEO (check meta tags, sitemap.xml, robots.txt)
   - Test mobile responsiveness

## Alternative Deployment Options

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

Configuration:
- Build command: `npm run build`
- Publish directory: `.next`
- Functions directory: `.netlify/functions`

### Docker

```dockerfile
# Dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t atozmart .
docker run -p 3000:3000 atozmart
```

## Pre-Deployment Checklist

- [ ] Update environment variables
- [ ] Test build locally (`npm run build`)
- [ ] Check all pages load correctly
- [ ] Verify cart/wishlist functionality
- [ ] Test mobile responsiveness
- [ ] Check SEO meta tags
- [ ] Verify sitemap.xml is accessible
- [ ] Test image loading
- [ ] Check console for errors
- [ ] Verify analytics (if configured)

## Performance Optimization

### Before Deployment

1. **Optimize Images**:
   - All images use Next.js Image component ✅
   - Consider converting to WebP format

2. **Bundle Analysis**:
```bash
npm run build
# Check bundle size in output
```

3. **Lighthouse Audit**:
   - Run in Chrome DevTools
   - Aim for 90+ scores

### After Deployment

1. **Monitor Performance**:
   - Use Vercel Analytics
   - Check Core Web Vitals
   - Monitor error rates

2. **CDN Configuration**:
   - Vercel automatically configures CDN
   - Ensure static assets are cached

## Troubleshooting

### Build Errors

**Node Version Error**:
```
Error: Node.js version >=20.9.0 required
```
Solution: Upgrade Node.js to version 20 or higher

**Module Not Found**:
```bash
npm install
npm run build
```

**TypeScript Errors**:
```bash
npm run lint
# Fix any TypeScript errors
```

### Runtime Errors

**Environment Variables Not Working**:
- Ensure variables start with `NEXT_PUBLIC_`
- Restart development server after changes
- Redeploy to Vercel after updating env vars

**404 on Dynamic Routes**:
- Check `generateStaticParams` is implemented
- Verify slugs match exactly

**Cart/Wishlist Not Persisting**:
- Check localStorage is enabled in browser
- Verify Zustand persistence is configured

## Monitoring & Maintenance

### Vercel Dashboard

- **Analytics**: Track page views, performance
- **Logs**: Check for runtime errors
- **Deployments**: View deployment history

### Regular Tasks

1. **Weekly**:
   - Check error logs
   - Monitor performance metrics
   - Review user feedback

2. **Monthly**:
   - Update dependencies
   - Review and optimize images
   - Check SEO rankings

3. **Quarterly**:
   - Audit accessibility
   - Performance optimization
   - Security updates

## Rollback

If deployment has issues:

```bash
# Vercel CLI
vercel rollback

# Or use Vercel Dashboard
# Go to Deployments → Select previous deployment → Promote to Production
```

## Support

For deployment issues:
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- GitHub Issues: Create an issue in your repository

---

**Ready to Deploy! 🚀**

Your AtoZ Mart application is production-ready and optimized for deployment.
