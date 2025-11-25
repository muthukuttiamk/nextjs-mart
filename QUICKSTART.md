# Quick Start Guide - AtoZ Mart Next.js

## Prerequisites

⚠️ **IMPORTANT**: Node.js >= 20.9.0 is required for Next.js 16

### Check Your Node Version
```bash
node --version
```

If you have Node.js 18.x, you need to upgrade to Node.js 20 or higher.

### Upgrade Node.js

**Using nvm (Recommended):**
```bash
# Install Node.js 20
nvm install 20

# Use Node.js 20
nvm use 20

# Set as default
nvm alias default 20
```

**Using apt (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Installation

```bash
# Navigate to project directory
cd nextjs-app

# Install dependencies
npm install

# Verify installation
npm list next react
```

## Development

```bash
# Start development server
npm run dev

# Open browser
# Visit: http://localhost:3000
```

## Build & Production

```bash
# Build for production
npm run build

# Start production server
npm start

# Production will run on: http://localhost:3000
```

## Project Structure

```
nextjs-app/
├── src/
│   ├── app/              # Pages (App Router)
│   ├── components/       # Reusable components
│   ├── lib/             # Utilities and API
│   ├── store/           # Zustand stores
│   ├── types/           # TypeScript types
│   └── data/            # JSON data files
├── public/              # Static assets
├── scripts/             # Build scripts
└── package.json         # Dependencies
```

## Key Features

### Pages
- **Home**: `/` - Hero, categories, deals, featured products
- **Products**: `/product/[slug]` - 200 product detail pages
- **Categories**: `/category/[slug]` - 11 category pages
- **Vendors**: `/vendor/[slug]` - 10 vendor pages
- **Cart**: `/cart` - Shopping cart
- **Wishlist**: `/wishlist` - Saved items
- **Static**: `/about`, `/contact`, `/offers`

### State Management
```typescript
// Cart
import { useCartStore } from '@/store/cart-store'
const { items, addItem, removeItem } = useCartStore()

// Wishlist
import { useWishlistStore } from '@/store/wishlist-store'
const { items, toggleItem } = useWishlistStore()
```

### Data Access
```typescript
import {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
  getAllCategories,
  getAllVendors
} from '@/lib/api/products'
```

## Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210
NEXT_PUBLIC_SUPPORT_EMAIL=support@atozmart.com
NEXT_PUBLIC_SUPPORT_PHONE=+919876543210
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format with Prettier

# Type checking
npx tsc --noEmit     # Check TypeScript errors

# Clean build
rm -rf .next         # Remove build cache
npm run build        # Rebuild
```

## Troubleshooting

### Node Version Error
```
Error: Node.js version ">=20.9.0" is required
```
**Solution**: Upgrade to Node.js 20 or higher (see Prerequisites)

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Testing

### Manual Testing
1. Start dev server: `npm run dev`
2. Open browser: `http://localhost:3000`
3. Test all pages and features
4. Check console for errors

### SEO Testing
1. View page source
2. Check for JSON-LD structured data
3. Verify meta tags
4. Test sitemap: `http://localhost:3000/sitemap.xml`
5. Test robots: `http://localhost:3000/robots.txt`

### Performance Testing
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run audit
4. Target: 90+ scores

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables (Vercel)
Add in Vercel dashboard:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_SUPPORT_EMAIL`
- `NEXT_PUBLIC_SUPPORT_PHONE`

## File Locations

### Important Files
- `src/app/layout.tsx` - Root layout
- `src/app/page.tsx` - Home page
- `src/components/` - All components
- `src/lib/api/products.ts` - Data access layer
- `src/store/` - Zustand stores
- `src/data/` - JSON data files

### Configuration Files
- `package.json` - Dependencies
- `tsconfig.json` - TypeScript config
- `tailwind.config.ts` - Tailwind config
- `next.config.ts` - Next.js config
- `.env.local` - Environment variables

## Getting Help

### Documentation
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com/docs
- Zustand: https://zustand-demo.pmnd.rs

### Project Documentation
- `README.md` - Project overview
- `DEPLOYMENT.md` - Deployment guide
- `TESTING.md` - Testing guide
- `ENV_TEMPLATE.md` - Environment variables

## Quick Tips

1. **Always use Node.js 20+**
2. **Run `npm run dev` for development**
3. **Check console for errors**
4. **Test on mobile devices**
5. **Use environment variables for configuration**
6. **Clear `.next` folder if build fails**
7. **Check `package.json` for available scripts**

---

**Ready to Start!** 🚀

Run `npm run dev` and visit `http://localhost:3000`
