import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.mdx',
  ],
  // remark-gfm's footnote label (<h2 class="sr-only">) only exists in
  // runtime-compiled MDX output, so Tailwind can't see it in any source file.
  safelist: ['sr-only'],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/container-queries'),
    // font-small/font-big must set an explicit weight: next/font registers
    // both Raleway weights under one family name, so family alone would
    // leave headings at the inherited weight (400 → rendered as 500).
    plugin(({ addUtilities }) => {
      addUtilities({
        '.font-small': {
          fontFamily: 'var(--font-raleway)',
          fontWeight: '500',
        },
        '.font-big': {
          fontFamily: 'var(--font-raleway)',
          fontWeight: '800',
        },
      });
    }),
  ],
};
export default config;
