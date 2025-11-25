# Testing Guide - AtoZ Mart Next.js

## Manual Testing Checklist

### 1. Home Page Testing
- [ ] Hero section displays correctly
- [ ] Category grid shows all 11 categories
- [ ] Fresh Deals section displays discounted products
- [ ] Top Rated Products section shows high-rated items
- [ ] Most Purchased section displays popular products
- [ ] Vendor spotlight shows vendor cards
- [ ] All links navigate correctly
- [ ] Mobile responsive layout works

### 2. Product Pages Testing
- [ ] Product detail page loads for any product
- [ ] Product image displays correctly
- [ ] Price and discount calculations are accurate
- [ ] Add to cart button works
- [ ] Quantity selector functions properly
- [ ] Add to wishlist button works
- [ ] Related products display
- [ ] Breadcrumbs navigate correctly
- [ ] Vendor link works
- [ ] Stock status displays correctly

### 3. Category Pages Testing
- [ ] All 11 category pages load
- [ ] Products filter by category correctly
- [ ] Product count is accurate
- [ ] Category description displays
- [ ] Breadcrumbs work
- [ ] Product grid is responsive

### 4. Vendor Pages Testing
- [ ] All 10 vendor pages load
- [ ] Vendor information displays
- [ ] Vendor products filter correctly
- [ ] Rating displays
- [ ] Location shows
- [ ] Vendors listing page works

### 5. Cart Functionality Testing
- [ ] Add products to cart
- [ ] Cart count updates in header
- [ ] Cart page displays all items
- [ ] Quantity increase/decrease works
- [ ] Remove item works
- [ ] Total price calculates correctly
- [ ] Cart persists after page refresh
- [ ] Empty cart state displays

### 6. Wishlist Functionality Testing
- [ ] Add products to wishlist
- [ ] Wishlist count updates in header
- [ ] Wishlist page displays all items
- [ ] Remove from wishlist works
- [ ] Wishlist persists after page refresh
- [ ] Empty wishlist state displays
- [ ] Heart icon toggles correctly

### 7. Navigation Testing
- [ ] Header navigation works
- [ ] Footer links work
- [ ] Mobile menu opens/closes
- [ ] Search bar displays
- [ ] Logo links to home
- [ ] All breadcrumbs navigate correctly

### 8. Static Pages Testing
- [ ] About page loads
- [ ] Contact page loads
- [ ] Contact form displays
- [ ] Offers page loads
- [ ] 404 page displays for invalid URLs

### 9. SEO Testing
- [ ] Meta tags present on all pages
- [ ] Open Graph tags present
- [ ] JSON-LD structured data present
- [ ] Sitemap.xml accessible at /sitemap.xml
- [ ] Robots.txt accessible at /robots.txt
- [ ] Page titles are descriptive
- [ ] URLs are SEO-friendly (slugs)

### 10. Performance Testing
- [ ] Pages load quickly
- [ ] Images load optimized
- [ ] No console errors
- [ ] Loading states display
- [ ] Error boundaries catch errors
- [ ] Smooth transitions

### 11. Mobile Responsiveness Testing
- [ ] All pages responsive on mobile
- [ ] Touch targets are adequate
- [ ] Text is readable
- [ ] Images scale properly
- [ ] Navigation works on mobile
- [ ] Cart/wishlist accessible

### 12. WhatsApp Integration Testing
- [ ] WhatsApp button displays
- [ ] Button is fixed at bottom-right
- [ ] Link opens WhatsApp correctly
- [ ] Pre-filled message works

## Automated Testing Commands

### Build Test
```bash
npm run build
```
Expected: Build completes successfully with no errors

### Lint Test
```bash
npm run lint
```
Expected: No linting errors

### Type Check
```bash
npx tsc --noEmit
```
Expected: No TypeScript errors

## Browser Testing

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Chrome Mobile
- [ ] Safari iOS
- [ ] Samsung Internet

## SEO Validation Tools

### Google Rich Results Test
1. Visit: https://search.google.com/test/rich-results
2. Test product page URL
3. Verify Product schema is valid
4. Check BreadcrumbList schema

### Schema.org Validator
1. Visit: https://validator.schema.org/
2. Paste page HTML
3. Verify all JSON-LD schemas are valid

### Lighthouse Audit
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run audit for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO
4. Target scores: 90+ for all categories

## Performance Benchmarks

### Expected Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1
- **Total Blocking Time**: < 200ms

### Pages to Test
- Home page
- Product detail page
- Category page
- Cart page

## Accessibility Testing

### WCAG 2.1 Level AA Compliance
- [ ] All images have alt text
- [ ] Color contrast is sufficient
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] ARIA labels present where needed
- [ ] Headings are hierarchical
- [ ] Forms have labels

### Tools
- Chrome DevTools Accessibility tab
- axe DevTools extension
- WAVE browser extension

## Load Testing

### Concurrent Users Test
```bash
# Using Apache Bench (if available)
ab -n 1000 -c 10 http://localhost:3000/
```

Expected: Server handles load without errors

## Security Testing

### Checklist
- [ ] No sensitive data in client-side code
- [ ] Environment variables properly configured
- [ ] No console.log in production
- [ ] HTTPS enforced (in production)
- [ ] No XSS vulnerabilities
- [ ] Input validation on forms

## Data Validation

### Product Data
- [ ] All 200 products load
- [ ] All images display
- [ ] Prices are formatted correctly
- [ ] Discounts calculate correctly
- [ ] SKUs are unique
- [ ] Slugs are unique

### Category Data
- [ ] All 11 categories load
- [ ] Category icons display
- [ ] Descriptions are present

### Vendor Data
- [ ] All 10 vendors load
- [ ] Vendor ratings display
- [ ] Locations are correct

## Known Issues / Limitations

### Current Limitations
1. Search functionality is UI-only (not functional)
2. No actual payment integration
3. No user authentication
4. No order management
5. No email notifications
6. No reviews system (data only)

### Future Enhancements
- Implement server-side search
- Add payment gateway (Razorpay)
- Add user authentication
- Implement order tracking
- Add email service
- Build reviews system

## Bug Reporting Template

```markdown
### Bug Description
[Clear description of the issue]

### Steps to Reproduce
1. Go to...
2. Click on...
3. See error...

### Expected Behavior
[What should happen]

### Actual Behavior
[What actually happens]

### Environment
- Browser: [e.g., Chrome 120]
- Device: [e.g., Desktop, iPhone 14]
- URL: [e.g., /product/tomato]

### Screenshots
[If applicable]
```

## Test Results Log

### Build Test Results
- Date: ___________
- Status: [ ] Pass [ ] Fail
- Notes: ___________

### Manual Testing Results
- Date: ___________
- Tester: ___________
- Pages Tested: ___________
- Issues Found: ___________

### Performance Test Results
- Date: ___________
- Lighthouse Score: ___________
- Load Time: ___________
- Issues: ___________

---

**Testing Status**: Ready for comprehensive testing
**Last Updated**: November 24, 2025
