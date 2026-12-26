# Meta tracking and Google indexing

Approved 2026-12-26.

**Why:** the client will run ads on Facebook and Instagram. Meta must learn who signs up and pays, and Google must be able to find the site. The client enters his own credentials; no developer is needed.

## Behaviour

**Meta & Google page (`/admin/marketing`, Super Admin only)**
- Tracking on/off, Pixel ID, access token, test event code, Meta domain code, Google Search code, "Send test event".
- It can't be on without a Pixel ID and a token. The token is stored encrypted and is never sent back to the browser.
- Codes can be pasted as the bare code or as the whole `<meta …>` tag.
- While a test code is saved, server events are marked as tests; the page says to clear it.

**Events**

| Action | Event | Sent from |
|---|---|---|
| Public page | PageView | browser |
| Course page | ViewContent | browser |
| Contact form, or a free course joined | Lead | browser + server |
| Account created | CompleteRegistration | browser + server |
| Checkout opened | InitiateCheckout | browser |
| bKash details sent | AddPaymentInfo | browser |
| Payment approved | Purchase (amount, BDT) | server only |

- Browser and server copies share one event id, so Meta counts them once.
- Purchase is server only: an admin approves later, when the student has usually left, and Meta only matches copies for 48 hours.
- Nothing is sent from admin, studio, account, learning or password/verification pages (their links hold secret tokens).
- Meta being down never delays or breaks a signup or payment; sending is retried.
- Email and phone are hashed before sending.

**Google:** sitemap, robots file, one official address per page (ad links with extra tags count as the same page), titles and preview images for shared links.

**Privacy text:** the cookie notice and privacy page no longer say "no advertising cookies".

## Approaches

1. **Own page + Pixel in the site + server events through the existing job queue (chosen).** No new service, no monthly cost.
2. Google Tag Manager. The client would have to build the events himself, and it does not cover the server half.
3. Keys in the server's settings files (the client's sample code). Every change needs a developer.

## Builder's calls

- Meta's visitor cookies, IP and browser name wait in Redis for 8 days (Meta refuses events older than 7), not in the database.
- The token's encryption key comes from the server's existing sign-in secret. If that changes, the token is entered again.

## Not included

AddToCart (no cart), Search event, consent buttons, product catalogue feed, Google Analytics, structured data.
