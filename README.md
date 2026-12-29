# Nick Tallant’s website

## Local development

Use Node.js 22.13 or later in the Node 22 release line.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

To preview the static export locally:

```bash
npm run build
python3 -m http.server --directory docs 8000
```

## GitHub Pages deployment

Before the first deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Confirm that `nicktallant.com` is still set as the custom domain. GitHub Pages manages the custom domain in settings for Actions deployments; the old root `CNAME` file is not needed.

The [Pages workflow](.github/workflows/pages.yml) builds and deploys the static `docs/` directory on pushes to `master`. If the first run happens before Pages is configured, rerun it from the Actions tab after updating the settings. Do not commit `docs/`.
