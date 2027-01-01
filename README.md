# חלי כהן - ציפורניים | Helli Nails

A Next.js (React) rebuild of the Wix site at https://www.hellinails.co.il. It has every page from the original site, and the URLs are the same, so old links keep working on the new domain.

| Page | URL |
| --- | --- |
| Home | `/` |
| Promo (landing page) | `/promo` |
| Accessibility statement | `/accesability` |
| Book online (services list) | `/book-online` |
| Service pages (9) | `/service-page/classic-manicure`, `/service-page/nail-extensions`, `/service-page/deluxe-manicure`, `/service-page/mani-pedi`, `/service-page/classic-pedicure`, `/service-page/medical-pedi`, `/service-page/gel-polish-removal`, `/service-page/gel-polish-manicure`, `/service-page/custom-design` |
| Members | `/members` |

The build also generates `sitemap.xml`, `robots.txt` and a favicon.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

1. In Vercel choose **Add New → Project** and import this GitHub repository. Vercel detects Next.js automatically, so you don't need to change any build settings. Vercel publishes the `main` branch.
2. Under **Settings → Domains**, add the domain and follow Vercel's DNS instructions.
3. The site's address (`https://www.hellinails.co.il`) is set in `lib/site.js`; canonical links, the sitemap and social share previews use it. If the domain changes, edit it there. You can also add an environment variable `NEXT_PUBLIC_SITE_URL` in Vercel; if you do, its type must be a plain (non-secret/"config") variable.

**If the Vercel link shows 404 NOT_FOUND:** open the project in Vercel and go to **Settings → Build and Deployment**. Make sure **Framework Preset** is **Next.js**, **Root Directory** is empty, and **Output Directory** has no override. Then go to **Deployments**, open the menu (⋯) on the latest deployment and choose **Redeploy**. The repo's `vercel.json` already sets the framework to Next.js.

## Where to edit content

| What | File |
| --- | --- |
| Phone, WhatsApp, Instagram, Facebook, address, email, Maps link | `lib/site.js` |
| Prices on the home page (מניקור ג׳ל ₪140 …) | `components/Prices.js` |
| "About" text | `components/About.js` |
| Booking services (names, durations, prices, descriptions) | `lib/services.js` |
| Accessibility statement | `app/accesability/page.js` |
| Instagram gallery posts | `data/instagram-posts.json` + images in `public/images/instagram/` |
| Logo files (The Nail Room) | `public/images/brand/` |
| Colors, fonts, spacing | `app/globals.css` |

## Differences from the Wix site

- **Booking:** Wix Bookings doesn't exist outside Wix, so each **Book Now** button opens a WhatsApp chat with the service name pre-filled. The members area's **Log In** button also opens WhatsApp.
- **Instagram feed:** The Wix Instagram widget was replaced by a static gallery of all 57 posts from [@the.nail.room_byhelli](https://www.instagram.com/the.nail.room_byhelli/), saved on 1 Jan 2027, with **עוד עבודות** (load more) and a photo viewer that links to each post. To add new posts, put the images in `public/images/instagram/` and list them in `data/instagram-posts.json`.
- **Accessibility widget:** The same UserWay widget (account `ZcTrFRk48i`) is loaded. If UserWay asks you to approve the new domain, add it in your UserWay dashboard.
- **Mobile:** The Wix site had a separate mobile layout. This site is responsive and follows that mobile layout.
