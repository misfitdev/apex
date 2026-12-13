# Misfit Development

The static homepage for `misfit.dev`. Serve `public/` on a static host. There is no build step.

## Preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open <http://127.0.0.1:8000/>.

The homepage uses grayscale copies of the published [Daisy mark](https://misfitdev.github.io/daisy/favicon.svg) and [GWS Floci wordmark](https://misfitdev.github.io/gws-floci/assets/gws-floci.svg), plus the [GitHub mark](https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png) for the GitHub link.

The magazine scraps are from the December 1924 issue of [Radio News](https://archive.org/details/radio-news-1924-12), pages 895 and 907.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the
source. GitHub requires an eligible plan to use Pages from a private repository.
Pull requests targeting `main` or `static-site` run the site checks. Pushes
to `static-site` run the same checks and publish `public/` to Pages.
If the `github-pages` environment restricts deployment branches, allow
`static-site` in its deployment rules.

## Support and privacy

The support and privacy pages are served at `support/` and `privacy/` under
the site URL. The support page enables submissions once its `data-endpoint`
attribute is set to the deployed Worker URL ending in `/submit`.

The Worker in `support-worker/` uses Cloudflare Email Sending. Cloudflare must
host DNS for the sender domain. If using a different sender domain, update
`SUPPORT_SENDER` and `allowed_sender_addresses` together. Enable Email Sending
for that domain, and verify the support mailbox as a destination if using
Workers Free. Set `SUPPORT_ORIGIN` to the exact origin serving the static pages.

From `support-worker/`, deploy with `npx --yes wrangler@4.173.1 deploy` and
set the destination with `npx --yes wrangler@4.173.1 secret put SUPPORT_RECIPIENT`.
Use the `workers.dev` URL Wrangler prints when setting `data-endpoint`.
The recipient is configured only as a Worker secret. The Worker sends the
submission directly via the email binding and has no support database.
Deletion of closed conversations still needs to happen in the support mailbox.

## Notes

[Notes](https://blog.misfit.dev/) publishes from the separate Jekyll repository. Add posts there in `_posts/`.

Both sites keep a local copy of the shared stylesheet, favicon, and font. The apex keeps its copies in `public/assets/`. The Notes repository keeps its copies in `assets/misfit/`. Copy intentional changes to both repositories so either site can build and deploy independently.
