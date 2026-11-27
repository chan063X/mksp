# MAKE SPACE SDN. BHD. — Jekyll + GitHub Pages

A static Jekyll website for the MAKE SPACE payment-solutions brand. It is an informational prototype only: no payment processing, card-data collection, APIs, or backend are included.

## Structure

- `site/_config.yml` — Jekyll site identity, metadata and domain configuration.
- `site/_layouts/default.html` — shared HTML shell, metadata and asset links.
- `site/_includes/` — reusable header and footer.
- `site/index.html` — the landing page and service sections.
- `site/assets/` — CSS and JavaScript assets.
- `site/CNAME` — prepares `mksp.my` as the GitHub Pages custom domain.
- `.github/workflows/pages.yml` — builds the `site/` directory with GitHub's Jekyll Pages action and deploys the generated artifact.

## Local development

Install Ruby and Bundler, then run:

```sh
cd site
bundle install
bundle exec jekyll serve --host 0.0.0.0
```

The local site is served at `http://localhost:4000`. To build the static output, run `bundle exec jekyll build`; Jekyll writes the result to `_site/`.

## Publish with GitHub Pages

1. Push this repository to a GitHub repository on the `main` branch.
2. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Allow the `Build and deploy Jekyll site to GitHub Pages` workflow to run. Subsequent pushes to `main` that change `site/` are deployed automatically.
4. To use `mksp.my`, ensure you control the domain and configure its DNS records to point to the GitHub Pages target shown by GitHub. Then verify the custom domain and HTTPS status in **Settings → Pages**. The `CNAME` file only declares the desired hostname; it does not change DNS.

## Before going public

Confirm the contact address `hello@mksp.my`, the actual products and supported payment flows, and all company/legal, licensing, compliance and security statements. The current site avoids unverified claims and states that service scope, certifications, regulatory status and commercial arrangements must be confirmed. Replace copy and contact details with information authorized by the company.

Google Fonts are loaded from fonts.googleapis.com; if external font requests are undesirable, remove the `@import` in `site/assets/css/styles.css` and retain the system-font fallbacks.
