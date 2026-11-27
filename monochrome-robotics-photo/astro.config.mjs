import { defineConfig } from 'astro/config';
const repo = process.env.GITHUB_REPOSITORY?.split('/') || [];
const owner = repo[0];
const name = repo[1];
export default defineConfig({
  site: owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321',
  base: owner && name.toLowerCase() !== `${owner.toLowerCase()}.github.io` ? `/${name}/` : '/',
  output: 'static',
  trailingSlash: 'always',
});
