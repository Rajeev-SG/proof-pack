# Acceptance Proof

## Flow

- Proof URL: `https://proof-pack.vercel.app`
- Primary user journey: paste a public webpage URL, submit it, and receive a complete review pack on-page
- Target analyzed URL: `https://vercel.com`

## Expected Behavior

1. The page accepts a public URL.
2. The app fetches the page server-side and returns a review pack.
3. The result includes summary, hierarchy critique, accessibility and mobile checklist, three suggestions, and a ship-readiness score.
4. Private or localhost URLs are rejected with a clear error.

## Observed Behavior

- Deployed API success:
  - `curl -s -X POST https://proof-pack.vercel.app/api/review -H 'Content-Type: application/json' -d '{"url":"https://vercel.com"}'`
  - Returned `status: complete` with populated score, checklist, and suggestions.
- Deployed API rejection:
  - `curl -s -X POST https://proof-pack.vercel.app/api/review -H 'Content-Type: application/json' -d '{"url":"http://localhost:3000"}'`
  - Returned the expected public-URL rejection message.
- Browser proof:
  - Opened `https://proof-pack.vercel.app`
  - Filled the main URL field with `https://vercel.com`
  - Submitted the form
  - Observed a rendered review pack with score, summary, critique, checklist, suggestions, and observed facts

## Viewport Evidence

- Desktop success state:
  - `output/playwright/proof-desktop.png`
  - `output/playwright/desktop-result-viewport.png`
- Mobile success state:
  - `output/playwright/mobile-top-viewport.png`
  - `output/playwright/mobile-result-viewport.png`

## Console And Browser Signals

- Desktop console log: `output/playwright/console-desktop.log`
- Mobile console log: `output/playwright/console-mobile.log`
- Both logs show `0` errors and `0` warnings on the successful deployed flow.

## Pass Or Fail

Pass.

The deployed MVP accepts a real public HTTPS URL, generates a useful review pack on-page, rejects localhost URLs clearly, and preserves a coherent input-to-output sequence on both desktop and mobile.

## Remaining Risk

- Some public targets may still fail due to the remote site’s bot protections, rate limits, or unusual markup.
- The deterministic summary can still read awkwardly on pages with strange title patterns, so future refinement should keep improving text normalization without hiding uncertainty.
