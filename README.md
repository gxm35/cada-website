# CADA website

A static site. Netlify rebuilds it on every push, so editing `content.js` on GitHub is enough.

## Common edits (all in content.js)

- **Add a member:** copy a block in `members`. Add a square JPEG to `assets/people/` and set `photo`; without one the page shows initials.
- **Add a client:** copy a block in `clients`, only after the client has agreed in writing to be named. Every client needs a `logo` and a `url`, the site its logo opens.
- **Recruiting:** `status` under `join` is written to stay true all year. Change it only if the process changes.
- **Wording:** avoid "this year", "incoming" and "will be", so the copy doesn't go out of date.

To preview locally, run `node build.js` and open `index.html`.

## Client logos

Save each as a transparent PNG, 300 by 300 pixels, logo centered. Use the file the client sent, without recoloring it.

## Keep out of this repository

Everything here is public once deployed, including comments in `content.js`. Contract status, client notes, and drafts belong in the club Drive.

## Contact form

Messages go through Web3Forms to claremontaerospacedefense@gmail.com. The destination is tied to the key at the top of `render.js`; to change it, register a new key at web3forms.com. The key is safe to publish.
