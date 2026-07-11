const createMDX = require('@next/mdx');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  turbopack: {
    root: __dirname,
  },
};

// Plugins must be strings (not imports) so Turbopack can serialize the config.
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      ['remark-frontmatter'],
      ['remark-mdx-frontmatter'],
      ['remark-math'],
      ['remark-gfm'],
    ],
    rehypePlugins: [['rehype-katex']],
  },
});

module.exports = withMDX(nextConfig);
