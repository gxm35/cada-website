# CADA website

A static site. Netlify rebuilds it on every push, so editing `content.js` on GitHub is enough.

## Common edits (all in content.js)

- **Add a member:** copy a block in `members`. Add a square JPEG to `assets/people/` and set `photo`; without one the page shows initials.
- **Add a client:** copy a block in `clients`, only after the client has agreed in writing to be named. Every client needs a `logo`.
- **Recruiting:** update `status` under `join` when a round opens or closes.

To preview locally, run `node build.js` and open `index.html`.

## Client logos

Save each as a transparent PNG, 300 by 300 pixels, logo centered. Use the file the client sent, without recoloring it.

## Keep out of this repository

Everything here is public once deployed, including comments in `content.js`. Contract status, client notes, and drafts belong in the club Drive.

## Contact form

Messages go through Web3Forms to claremontaerospacedefense@gmail.com. The destination is tied to the key at the top of `render.js`; to change it, register a new key at web3forms.com. The key is safe to publish.
