
module.exports = {
  title: "Raíz",
  url: "https://brunildisimo.github.io",
  baseUrl: "/home/",
  organizationName: "brunildisimo",
  projectName: "raiz",
  presets: [
    [
      "classic",
      {
        docs: false,
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          postsPerPage: 5,
          routeBasePath: 'blog',
          // remarkPlugins removed for compatibility
        },
        pages: {},
      }
    ]
  ],
  themes: [
    '@docusaurus/theme-live-codeblock'
  ],
  themeConfig: {
    navbar: {
      title: 'Raíz',
      logo: {
        alt: 'Raíz Logo',
        src: 'https://docusaurus.io/img/docusaurus.png',
      },
      items: [
        { to: '/', label: 'Home', position: 'left' },
        { to: '/blog', label: 'Blog', position: 'left' },
        { to: '/code', label: 'Code', position: 'left' },
        {
          href: 'https://github.com/brunildisimo/home',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blog' },
            { label: 'Code', to: '/code' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/brunildisimo/home' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} brunildisimo. Built with Docusaurus.`,
    },
  },
}
