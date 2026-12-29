# Google Analytics Setup Guide

## ✅ Configuration Complete

Your Google Analytics 4 is now configured with:
- **Measurement ID**: `G-GBBKJ8XYRJ`
- **Property**: Mihikalicious Portfolio
- **Domain**: mihikalicious.co

## 📊 What's Tracked

### Automatic Events
- **Page Views**: Every page load
- **Section Views**: When users scroll to different sections
- **Scroll Depth**: How far users scroll
- **Engagement Time**: Time spent on site

### Custom Events
1. **External Link Clicks**
   - Instagram links in Work and Contact

2. **Form Submissions**
   - Contact form submissions
   - Success/failure status

3. **Reels**
   - Opening a full reel, with the brand name

## 🔧 Implementation Details

### 1. Measurement ID (src/data/site.js)
Set `googleAnalyticsId` under `meta`. An empty value (`''`) turns analytics off.
No environment variable or GitHub secret is needed.

### 2. Script (vite.config.js)
The build adds this to the page, using that ID:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-GBBKJ8XYRJ"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-GBBKJ8XYRJ', {
    page_path: window.location.pathname,
  });
</script>
```

### 3. Event Helpers (src/hooks/useAnalytics.js)
- Provides helper functions for custom events
- Page views are sent by the script above, not by this file

## 🚀 Testing Analytics

### Local Testing
1. Start dev server:
   ```bash
   npm run dev
   ```

2. Open browser console (F12)

3. Check for gtag:
   ```javascript
   console.log(window.gtag)
   ```

4. Verify events:
   ```javascript
   window.dataLayer
   ```

### Production Testing
1. Deploy to GitHub Pages
2. Visit https://mihikalicious.co
3. Open Google Analytics Real-Time report
4. Verify your visit appears

## 📈 Viewing Analytics Data

### Real-Time Reports
1. Go to [Google Analytics](https://analytics.google.com)
2. Select your property
3. Navigate to **Reports** → **Real-time**
4. See live visitors and events

### Standard Reports
- **Acquisition**: How users find your site
- **Engagement**: What users do on your site
- **Monetization**: Not applicable for portfolio
- **Retention**: Returning visitors
- **Demographics**: User age, gender, location

## 🎯 Key Metrics to Monitor

### Traffic Metrics
- **Users**: Unique visitors
- **Sessions**: Total visits
- **Page Views**: Total pages viewed
- **Bounce Rate**: Single-page visits

### Engagement Metrics
- **Average Session Duration**: Time on site
- **Pages per Session**: Pages viewed per visit
- **Event Count**: Total interactions

### Conversion Metrics
- **Contact Form Submissions**: Goal completions
- **Instagram Clicks**: Social engagement
- **External Link Clicks**: Referral traffic

## 🔍 Custom Events Reference

### Section Views
```javascript
trackSectionView('home')
trackSectionView('brands')
trackSectionView('gallery') // Work
trackSectionView('about')
trackSectionView('rates')
trackSectionView('contact')
```

### External Links
```javascript
trackExternalLink('https://www.instagram.com/mihikalicious/', 'Instagram Link - Gallery')
trackExternalLink('https://www.instagram.com/mihikalicious/', 'Instagram Link - Contact')
```

### Reels
```javascript
trackEvent('reel_open', { brand: 'Skechers' })
```

### Form Submissions
```javascript
trackFormSubmit('contact_form', true)  // Success
trackFormSubmit('contact_form', false) // Failure
```

## 🛠️ Troubleshooting

### Analytics Not Showing Data?

1. **Check Measurement ID**
   - Verify `googleAnalyticsId` in `src/data/site.js` is `G-GBBKJ8XYRJ`
   - Check it matches your GA4 property

2. **Check Browser Console**
   - Look for gtag errors
   - Verify `window.gtag` exists

3. **Disable Ad Blockers**
   - Ad blockers prevent GA tracking
   - Test in incognito mode

4. **Wait for Data**
   - Real-time: Instant
   - Standard reports: 24-48 hours

5. **Check Filters**
   - Ensure no IP filters blocking you
   - Check data stream settings

### Common Issues

**Issue**: No data in Real-Time
- **Solution**: Clear cache, disable ad blocker, check measurement ID

**Issue**: Events not tracking
- **Solution**: Check browser console for errors, verify gtag is loaded

**Issue**: Wrong domain in reports
- **Solution**: Update data stream URL in GA4 settings

## 📱 Enhanced Measurement

GA4 automatically tracks:
- ✅ Page views
- ✅ Scrolls (90% depth)
- ✅ Outbound clicks
- ✅ Site search (if applicable)
- ✅ Video engagement
- ✅ File downloads

## 🔐 Privacy & Compliance

### Data Collection
- No personally identifiable information (PII)
- Anonymous user tracking
- Cookie consent not required (informational site)

### GDPR Compliance
- Analytics for site improvement only
- No marketing or advertising use
- Users can opt-out via browser settings

## 📊 Recommended Reports

### Weekly Check
1. **Real-time Overview**: Current visitors
2. **Acquisition Overview**: Traffic sources
3. **Engagement Overview**: Popular pages

### Monthly Review
1. **User Acquisition**: Growth trends
2. **Engagement**: Content performance
3. **Events**: Interaction patterns

## 🎓 Resources

- [GA4 Documentation](https://support.google.com/analytics/answer/10089681)
- [Event Tracking Guide](https://developers.google.com/analytics/devguides/collection/ga4/events)
- [Real-Time Reports](https://support.google.com/analytics/answer/9271392)
- [Custom Events](https://support.google.com/analytics/answer/9267735)

## ✅ Setup Checklist

- [x] Measurement ID created: `G-GBBKJ8XYRJ`
- [x] gtag.js script added at build time
- [x] Analytics hook implemented
- [x] Custom events configured
- [x] ID set in `src/data/site.js`
- [ ] Test in production
- [ ] Verify Real-Time data
- [ ] Set up custom reports
- [ ] Configure alerts (optional)

---

**Measurement ID**: G-GBBKJ8XYRJ  
**Domain**: mihikalicious.co  
**Last Updated**: February 2026  
**Status**: Active ✅
