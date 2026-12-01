# Westridge

Static site for flywestridge.com (Westridge Private Aviation). Plain HTML, no build step.

- Pages: `index.html`, `on-demand-charter.html`, `aircraft.html`, `why-westridge.html`, `safety.html`, `about.html`, `request-a-quote.html`, `privacy.html`, `terms.html`
- Styles are inline per element; `assets/site.css` holds the base rules and the mobile menu breakpoint; `assets/site.js` passes the home page quote fields to the request form
- Images: `assets/img/`, Unsplash photos graded to the palette

## Before Launch

Search the HTML for `[` to find placeholders: quote and payment terms, crew and insurance minimums, founder story, founder portrait, and the bracketed items in privacy.html and terms.html.

Not yet on the site: California Seller of Travel number (add to the footer once issued). The privacy policy, terms and broker disclosure are drafts that need legal review.

The quote form posts to Web3Forms, which emails each request to hello@flywestridge.com. The access key is in request-a-quote.html.

## Hosting

GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/ (root)`.
