import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://arashdma.github.io',
  base,
  integrations: [sitemap()],
  // The case studies live on Medium; old links to the short on-site pages still work.
  redirects: {
    '/work/hamgozar': 'https://medium.com/@Arashdma/hamgozar-turning-phone-based-mall-services-into-a-trackable-operations-platform-5f6df3fb73c7',
    '/work/football360': 'https://medium.com/@Arashdma/sarzarb-designing-football-360s-short-form-video-experience-18ea75b792d3',
    '/work/asroon': 'https://medium.com/design-bootcamp/case-study-redesigning-the-plp-to-increase-the-clarity-in-pricing-277079999363',
  },
  build: {
    format: 'directory',
  },
});
