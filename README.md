# Reusable Donation Page

A dependency-free static donation page for open-source projects. It supports:

- WeChat Pay and Alipay QR images
- PayPal donation link and copyable account email
- Chinese/English browser language detection
- Light/dark theme with manual toggle
- Responsive mobile layout
- GitHub Pages or any static web hosting

## Use for another project

1. Copy this entire folder.
2. Replace the QR images in `assets/`.
3. Edit `config.js`:
   - `projectName`
   - `tagline`
   - `backUrl`
   - `paypalEmail`
   - QR file paths
4. Open `index.html` in a browser, or publish the folder to GitHub Pages.

No build step, npm package, server, or external CDN is required.

## PayPal note

The default button uses PayPal's classic donation endpoint with the configured business email. If you create an official PayPal donation button or PayPal.Me link, replace `paypalButton.href` in `index.html` or extend `config.js` with a `paypalUrl` field.

## QR source

The current JDEdit QR images were cropped from the user-provided combined payment screenshot. Keep the original payment accounts unchanged and verify the images before publishing.
