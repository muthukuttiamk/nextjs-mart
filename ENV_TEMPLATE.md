# Environment Variables Template

## Required Variables

### Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

### Contact Information
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210
NEXT_PUBLIC_SUPPORT_EMAIL=support@atozmart.com
NEXT_PUBLIC_SUPPORT_PHONE=+919876543210

### Analytics (Optional)
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
# NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

### Payment Gateway (Future)
# NEXT_PUBLIC_RAZORPAY_KEY=rzp_test_xxxxx
# RAZORPAY_SECRET=xxxxx

### Email Service (Future)
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-app-password

## Development vs Production

For development, use:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For production, use your actual domain:
```
NEXT_PUBLIC_SITE_URL=https://atozmart.com
```

## Setup Instructions

1. Copy this file to `.env.local`:
   ```bash
   cp ENV_TEMPLATE.md .env.local
   ```

2. Update the values with your actual configuration

3. Restart the development server:
   ```bash
   npm run dev
   ```

## Security Notes

- Never commit `.env.local` to version control
- Use different values for development and production
- Keep API keys and secrets secure
- Use environment-specific variables in Vercel/deployment platform
