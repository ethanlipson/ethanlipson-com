import type { Config } from 'tailwindcss';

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
    extend: {
      fontFamily: {
        small: ['var(--font-raleway)'],
        big: ['var(--font-raleway-heavy)'],
      },
    },
  },
  plugins: [require('@tailwindcss/container-queries')],
};
export default config;
