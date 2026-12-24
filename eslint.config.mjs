/* Lint rules: the Next.js recommended set for React and TypeScript. */
import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';

const config = [
  ...next,
  ...ts,
  { ignores: ['out/**', '.next/**', 'public/**', 'next-env.d.ts'] },
  {
    rules: {
      // The static export has no image optimiser, and pages are plain files, so <img> and <a> are right.
      '@next/next/no-img-element': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      // Browser-only state (storage, media queries) has to be read after mount in a static export.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
];

export default config;
