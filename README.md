# Fizz & Fibs sales page, built for Payhip

A static page showing a Payhip sales page build for a fictional printable party game, with its checks. It deploys to Vercel as is, with no build step: `vercel deploy`.

## What is on the page
- **The page**: the sales page itself (three scoped embed blocks, two native Payhip sections) in a stand-in store theme, with a build map and a heavy-theme toggle.
- **Built to the design**: design sizes measured at 390 and 1360 px, theme-proofing, the page on a throttled phone.
- **Checkout and delivery**: the Payhip setup sheet, buy-button checks, the PDF stamp test, paste-ready embed blocks.
- **Launch tests**: the test orders and the pixel and delivery checks.
- **Notes**: decisions, open questions, measured and not measured, files, sources.

## Measured
- Built to the design: 87 of 87 measurements within 1 px at 390 and 1360 px.
- Theme-proof: under a heavy theme, 0 of 1452 style values in the embed blocks changed; the unscoped copy changed 45.
- Phone (390 px, throttled 4G, 4x slower CPU): largest content painted in 0.9 s; 370 KB transferred; 9 of 9 block buttons and links at least 44 px tall.
- Buy buttons: 8 of 8 open their own edition's checkout on the store domain; 7 of 7 planted link mistakes caught.
- PDF stamp zone: 0 of 6048 stamp boxes touch print content on the 6 sample pages; on an edge-to-edge sheet 882 of 1008 do.
- Setup sheet: passes; 11 of 11 planted setup mistakes caught.
- Pixel and delivery checks: 9 of 9 planted faults caught; the example capture passes for 8 of 8 orders.
- Browser: axe 4.14.1, 22 views at 1360 and 390 px in light and dark, 0 violations; 18 of 18 functional checks pass.

## Not measured
- Your design file, copy, artwork or videos: everything here is invented and labelled.
- A real Payhip store: checkout, download, coupons, affiliates and pixels were not run against Payhip, Meta or TikTok; the launch tests do that on your account.
- Instagram's and TikTok's in-app browsers: phone numbers come from Chromium with throttling.
- The exact size and position of Payhip's PDF stamp: the sweep covers a range; one test purchase confirms it.
- Legal or tax questions (GST, consumer law, affiliate disclosure).

## Files
- `index.html`, `lab.css`, `theme.css`, `theme-heavy.css`, `js/`: the page. `blocks/`: the scoped block styles and the block script.
- `media/`: the invented videos, posters, captions and artwork. `files/`: downloads (paste-ready blocks, setup sheet, sample PDFs, results).
- `fonts/`: Shrikhand, Outfit and Commit Mono, self-hosted under the SIL Open Font License (licences included).
- `vercel.json`: security headers including a Content-Security-Policy and `noindex`.

Fizz & Fibs and Little Fib Co. are fictional; every name, price, card, video and PDF is invented.

Prepared by Santiago
