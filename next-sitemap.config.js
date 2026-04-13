/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://chamitours.com',
  generateRobotsTxt: false, // We have our own robots.txt
  sitemapSize: 7000,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/admin', '/admin/*', '/api/*'],
  additionalPaths: async (config) => [
    // High-priority pages
    await config.transform(config, '/'),
    await config.transform(config, '/about'),
    await config.transform(config, '/tours'),
    await config.transform(config, '/packages'),
    await config.transform(config, '/destinations'),
    await config.transform(config, '/gallery'),
    await config.transform(config, '/blogs'),
    await config.transform(config, '/contact'),
  ],
  transform: async (config, path) => {
    // Set priority per page type
    const priorities = {
      '/': 1.0,
      '/tours': 0.9,
      '/packages': 0.9,
      '/destinations': 0.85,
      '/gallery': 0.8,
      '/about': 0.75,
      '/contact': 0.75,
      '/blogs': 0.8,
    };
    return {
      loc: path,
      changefreq: path === '/' ? 'daily' : 'weekly',
      priority: priorities[path] ?? 0.7,
      lastmod: new Date().toISOString(),
      alternateRefs: [
        { href: `https://chamitours.com${path}`, hreflang: 'en' },
        { href: `https://chamitours.com${path}`, hreflang: 'de' },
        { href: `https://chamitours.com${path}`, hreflang: 'x-default' },
      ],
    };
  },
};
