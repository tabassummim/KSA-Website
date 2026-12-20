# Knowledge & Skill Academy — website

Pages: `index.html` (Home), `articles.html`, `videos.html`, `contact.html`.

## Add or change content
Everything is in **`js/data.js`**:
- **YouTube links:** paste each video's link into its `url: ""`. While it's empty, the card opens the channel.
- **New video:** put the thumbnail in `assets/thumbs/` and copy one line in `VIDEOS`.
- **New post / carousel:** make `assets/articles/<id>/` with `01.jpg, 02.jpg …`, then copy one block in `ARTICLES` and set `slides` to the number of images.

## Put it online (GitHub Pages)
1. Create a public repo on GitHub, e.g. `ksa-website`.
2. Upload everything in this folder (drag-and-drop on GitHub, or GitHub Desktop).
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. After a minute the site is live at `https://<your-username>.github.io/ksa-website/`.

Visitors can browse and use the site, but only you can change it.
