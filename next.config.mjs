/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Old Wix template pages with placeholder text and wrong prices.
      { source: '/service-page/gel-polish-manicure', destination: '/treatments/gel-polish', permanent: true },
      { source: '/service-page/:slug', destination: '/', permanent: true },
      { source: '/book-online', destination: '/', permanent: true },
      // Sitemap files the old Wix site published; Google may still request them.
      { source: '/pages-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/booking-services-sitemap.xml', destination: '/sitemap.xml', permanent: true },
    ];
  },
};

export default nextConfig;
