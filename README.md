# Sanil Patel portfolio: GitHub Pages deployment

This folder is the whole site: `index.html` plus the `images/` folder.
Keep the folder structure as it is. The page loads its images from `images/`.

## 1. Put the site on GitHub
1. Create a GitHub account if you don't have one.
2. Create a new repository. For a site on your own domain, the name doesn't matter.
3. Upload everything in this folder (`index.html`, `images/`, this README) to the repository's main branch.
   The easiest way is "Add file" → "Upload files" on the repository page, then "Commit changes".

## 2. Turn on GitHub Pages
1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Set the branch to `main` and the folder to `/ (root)`, then click **Save**.
4. After a minute or two GitHub shows the site address, which looks like `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## 3. Connect your domain
1. In **Settings → Pages → Custom domain**, enter your domain (for example `www.yourname.com`) and save.
2. Once the DNS below is set up, tick **Enforce HTTPS**.

### DNS records (set these where your domain's DNS is managed)
- **Apex / root domain** (for example `yourname.com`): four `A` records pointing to
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- **www** (for example `www.yourname.com`): one `CNAME` record pointing to `YOUR-USERNAME.github.io`.

If the domain is still registered or managed with Wix, change the records in Wix's domain DNS settings.
Changes can take up to a day to spread, though usually it's much quicker.


## Files
- `index.html`: the page layout and its containers. Edit this for structural changes.
- `styles.css`: all styling, including the phone and desktop breakpoints.
- `cases.js`: the content for every project (titles, summaries, sections, team lists and image references). Edit this for copy and image changes.
- `site.js`: the behaviour (loading sequence, navigation, carousel, lightbox, logo ticker and Home button).
- `images/`: every image, video and the CV PDF, named by ID.
- `.nojekyll`: tells GitHub to serve the files as they are.

## Updating the site later
Edit `index.html` or replace files in `images/`, then upload them again. GitHub Pages publishes the new version automatically.
