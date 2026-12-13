# Taqueria California

Official website for Taqueria California, a Mexican food truck in Tulsa, Oklahoma.

The site is published at [taqueriacalifornia.github.io](https://taqueriacalifornia.github.io/).

## Publishing

Merging to `main` publishes the site. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on that push, and it can also be started by hand. On Node 22 it runs `npm ci` and `npm test` (the test script builds `dist/`). If either fails, nothing is published. If both succeed, the workflow pushes `dist/` to the `gh-pages` branch, which is what GitHub Pages serves.

Static files the live site needs already live in `public/` and are copied into `dist/`, including `.nojekyll`.
