// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	output: 'static',
	// TODO : renseigner l'URL publique du site (active l'URL canonique et l'image Open Graph).
  site: 'https://nicolas-jarach-dev.fr',
});
