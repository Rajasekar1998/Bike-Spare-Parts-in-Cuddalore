# Spare King Cuddalore — SEO & Website README

## Website overview
- **Business name:** Spare King
- **Website type:** Single-page motorcycle and two-wheeler spare-parts enquiry website
- **Service locality currently stated:** Cuddalore, Tamil Nadu, India
- **Main page:** `index.html`
- **Styles:** `style.css`
- **Interactive parts finder:** `script.js`
- **Crawler rules:** `robots.txt`
- **XML sitemap:** `sitemap.xml`

## SEO already present in the supplied website
The current `index.html` includes:
- A Cuddalore-focused page title and meta description.
- A `robots` meta tag set to `index, follow`.
- Open Graph title, description and site-name metadata.
- Local page copy describing two-wheeler spare-parts enquiries in Cuddalore.
- `AutoPartsStore` structured data with Cuddalore, Tamil Nadu, India as the known locality.
- Image alternative text for the Spare King logo.

The supplied `robots.txt` currently allows crawling:
```
User-agent: *
Allow: /
```

## Important: finish these items before publishing
1. Replace `https://YOUR-DOMAIN.example/` in `sitemap.xml` and `robots.txt` with the real, public website URL (for example, `https://www.yourdomain.in/`). Do not publish the placeholder.
2. Use one preferred version of the domain (www or non-www) and redirect the other version to it using your hosting provider. Add a matching canonical URL to the page after the final domain is known.
3. Confirm the correct shop address and PIN code before adding them to the website or structured data.
4. Add the real shop telephone/WhatsApp number and verified opening hours, if the business wants them displayed.
5. Confirm the actual home-delivery area and charges. The current wording correctly asks customers to confirm coverage and charges.
6. Replace demo catalogue prices and sample model/part data in `script.js` with verified business information before presenting them as live prices. The page currently labels prices as samples.
7. Check that the logo file referenced in `index.html` exists at the same relative path on the deployed site:
   `Chrome_20Superbike_20Spare_20King_20Emblem(1).webp`
8. Test the website on mobile and desktop. Check the parts finder, category filters, WhatsApp enquiry flow, navigation menu, images and all links.
9. Create or claim the Google Business Profile. Keep the business name, address, phone and hours consistent with the website. Do not add invented details or fake reviews.
10. Verify the domain in Google Search Console and submit the sitemap URL:
    `https://YOUR-DOMAIN.example/sitemap.xml`
11. Check Search Console for indexing, sitemap, mobile usability and structured-data issues after launch.

## Sitemap notes
This project is currently a single-page website. The sitemap therefore contains only the homepage URL. The page sections (`#home`, `#categories`, `#parts-finder`, `#contact`) are anchors on the same document, not separate pages, so they are not listed as separate sitemap URLs.

Update the placeholder domain in `sitemap.xml` and in the sitemap line in `robots.txt` before deployment. Keep the sitemap URL absolute and use the exact preferred HTTPS domain.

## Suggested primary search phrases
Use these naturally in page content and business listings where accurate:
- Spare King Cuddalore
- bike spare parts in Cuddalore
- two-wheeler spare parts in Cuddalore
- motorcycle spare parts Cuddalore
- Bajaj spare parts Cuddalore
- Yamaha spare parts Cuddalore
- Honda spare parts Cuddalore
- TVS spare parts Cuddalore
- Hero spare parts Cuddalore
- Suzuki spare parts Cuddalore

Avoid keyword stuffing. Do not create separate brand/location pages unless each page has genuinely useful, distinct information.

## Important SEO expectation
A sitemap helps search engines discover URLs; it does not guarantee indexing, ranking, traffic or a first-page position. Google controls crawling, indexing and search rankings.
