# Image Requirements for Purpose Boxing Club Website

## Required Images

Place the following images in the `/public` folder:

### Logo Files
- `Purpose Boxing_Light (1).png` - Main logo for favicon and social media
- `Purpose Boxing_Light (5).png` - Circular logo displayed in top-right corner (80x80px recommended)

### Hero Section
- `original-FDD67514-FE8D-4823-B38B-0FD4DE89036E (2).jpeg` - Main hero image showing boxer with hand wraps

### Program Images
- `final-purpose-img-1.png` - Intro to Boxing program image
- `final-purpose-img-2.png` - Youth Boxing Program / Coach Emerson image
- `final-purpose-img-3.png` - Women's Boxing / Competition Team image

## Image Optimization Tips

1. **Format**: Use WebP format for better compression (or high-quality JPEG)
2. **Hero Image**: Minimum 1920x1080px, optimized to under 500KB
3. **Program Images**: 600x400px minimum, optimized to under 200KB each
4. **Logo**: PNG with transparent background, 500x500px minimum
5. **Compression**: Use tools like TinyPNG or Squoosh.app before uploading

## Missing Images?

If any images are missing, you can:
1. Use placeholder images from services like Unsplash (boxing-related)
2. Replace the file paths in `src/App.tsx` with your actual image paths
3. Use the following search terms for placeholder images:
   - "boxing training"
   - "boxing gym"
   - "women boxing"
   - "youth boxing"
   - "boxing coach"

## Current Image Paths in Code

All image references are in `src/App.tsx`. Search for:
- `heroImages` (line ~74)
- `programs` array (line ~128)
- Logo references throughout the navigation and hero section
