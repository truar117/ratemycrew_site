// @ts-check
import { defineConfig } from 'astro/config';
import { env } from 'node:process';

const isGitHubActions = env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: 'https://truar117.github.io',
  base: isGitHubActions ? '/ratemycrew_site' : '/',
  trailingSlash: 'always',
});
