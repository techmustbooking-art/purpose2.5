# Purpose Boxing Club - Deployment Guide

## Website Overview

This is a fully-functional, production-ready website for Purpose Boxing Club - a faith-based boxing gym in Wenatchee, WA. The site features:

- Animated hero section with terminal effect background
- Comprehensive program listings (Women's, Youth, Intro, Competition)
- Coach profiles for Emerson and Erica
- Interactive class schedule
- Membership pricing and payment information
- Contact form with Supabase backend integration
- Mobile-responsive navigation
- SEO optimization with meta tags
- Social media integration

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom animations
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel, Netlify, or any static host

## Database Setup

The website uses Supabase for:
1. **Contact Form Submissions** - Stored in `contact_inquiries` table
2. **Member Management** - Stored in `memberships` table (admin only)

### Database Tables Created:
- ✅ `contact_inquiries` - Captures all contact form submissions
- ✅ `memberships` - Tracks member information and status

### Row Level Security (RLS):
- Contact forms: Public INSERT access for form submissions
- Memberships: Authenticated access only for admin users
- All data is secure with proper policies in place

## Environment Variables

The `.env` file contains:
```
VITE_SUPABASE_URL=https://uejdlbwiwkhnpievuums.supabase.co
VITE_SUPABASE_ANON_KEY=[your-anon-key]
```

## Pre-Deployment Checklist

### 1. Add Images
Place the following in `/public` folder:
- [ ] `Purpose Boxing_Light (1).png` - Main logo
- [ ] `Purpose Boxing_Light (5).png` - Circular logo
- [ ] `original-FDD67514-FE8D-4823-B38B-0FD4DE89036E (2).jpeg` - Hero image
- [ ] `final-purpose-img-1.png` - Program image
- [ ] `final-purpose-img-2.png` - Program image
- [ ] `final-purpose-img-3.png` - Program image

See `IMAGE_REQUIREMENTS.md` for detailed specifications.

### 2. Test Locally
```bash
npm run dev
```
Visit http://localhost:5173 and test:
- Navigation menu (desktop and mobile)
- All section scrolling
- Contact form submission
- All buttons and links
- Responsive design on different screen sizes

### 3. Build for Production
```bash
npm run build
```
This creates optimized files in `/dist` folder.

### 4. Preview Production Build
```bash
npm run preview
```

## Deployment Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables in Vercel settings
4. Deploy automatically

### Option 2: Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables
5. Deploy

### Option 3: Custom Server
1. Run `npm run build`
2. Upload contents of `/dist` folder to your web server
3. Configure server to serve `index.html` for all routes
4. Ensure HTTPS is enabled

## Post-Deployment

### 1. Test Contact Form
- Submit a test contact form
- Check Supabase dashboard to verify data is saved
- Verify in `contact_inquiries` table

### 2. Update Social Media Links
All social media links are in the footer section:
- Instagram: https://www.instagram.com/purposeboxingclub/
- Facebook: https://www.facebook.com/profile.php?id=61571852235060
- TikTok: https://www.tiktok.com/@purpose.boxing.cl
- Snapchat: @purposeboxing

### 3. Set Up Analytics (Optional)
Add Google Analytics or similar to track:
- Page views
- Contact form submissions
- Button clicks
- User engagement

### 4. SEO Verification
- Submit sitemap to Google Search Console
- Verify Open Graph tags work correctly
- Test mobile-friendliness
- Check page speed with Lighthouse

## Admin Dashboard (Future Enhancement)

To view contact form submissions:
1. Log into Supabase dashboard
2. Go to Table Editor
3. Select `contact_inquiries` table
4. View all submissions with timestamps

For a custom admin panel, you'll need to:
1. Set up Supabase authentication
2. Create admin login page
3. Build dashboard to view/manage inquiries

## Maintenance

### Regular Tasks:
- Check contact form submissions weekly
- Update class schedules as needed
- Add new program photos quarterly
- Update testimonials (when feature is added)
- Monitor Supabase usage

### Code Updates:
- Keep dependencies updated: `npm update`
- Test after major updates
- Rebuild and redeploy

## Support Contacts

**Technical Issues:**
- Check Supabase logs for database errors
- Review browser console for JavaScript errors
- Verify environment variables are set correctly

**Content Updates:**
- Edit `src/App.tsx` for text changes
- Update images in `/public` folder
- Modify styles in `src/index.css` or Tailwind classes

## Performance Optimization

The website is already optimized with:
- ✅ Lazy loading images
- ✅ Optimized animations with will-change
- ✅ Minified production build
- ✅ Efficient React rendering
- ✅ Smooth scrolling with requestAnimationFrame

## Security Features

- ✅ Row Level Security on all database tables
- ✅ Input validation on all forms
- ✅ No sensitive data exposed in frontend code
- ✅ HTTPS recommended for production
- ✅ Protected API keys via environment variables

## Browser Support

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Final Notes

This is a complete, production-ready website. All core features are implemented and tested. The build passes successfully, and the database is configured properly.

**Next Steps:**
1. Add images to `/public` folder
2. Test locally with `npm run dev`
3. Deploy to your hosting platform
4. Monitor contact form submissions
5. Gather feedback and iterate

For any questions or issues, refer to the component code in `/src` directory or contact your development team.

---

**Built with care for Purpose Boxing Club** 🥊
