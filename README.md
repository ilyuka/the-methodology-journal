# The Methodology Journal

An independent Astro publication on English language teaching. The launch issue includes sixteen full articles, credited to Ilya Shulepov, with an editorial timeline of one post per day.

## Run locally

Requires Node.js 22.12 or later and npm. The workflow uses Node 24.

```sh
npm install
npm run dev
```

Open `http://localhost:4321/`. For a production build and preview, run the following.

```sh
npm run build
npm run preview
```

The static output is in `dist/`.

## Maintain the journal

Copy a Markdown entry in `src/content/approaches/` and give it a unique URL-safe `slug`. Set `status: draft` while writing. Drafts and future-dated publications are omitted from generated routes. Forthcoming entries have public introductions, and samples have public reading pages.

- Set `title`, `excerpt`, and thematic `category` from `src/data/site.ts`. Use `type` for the editorial format. The six allowed values are listed in `src/content.config.ts`.
- Set `author` to the actual credit and `readingTime` to estimated whole minutes. Use quoted YYYY-MM-DD values for `publishedAt` and `updatedAt`. Keep unknown values null. A later update date adds an Updated label. New appears for seven days from midnight UTC at the publication date.
- Use `status: published` when the article is ready and dated. Rebuild to refresh the newest-first homepage and RSS feed at `rss.xml`. The homepage selector pairs articles with contemporary photos in `src/pages/index.astro`.
- For a classroom example, use the optional `material` fields in `clt.md`. Set `featuredImage` to an image key or null. Add new optimized files in `public/images/`, register their dimensions and credits in `src/data/images.ts`. Optional `shortTitle` and `related` slugs control headline variants and related reading. Level-two Markdown headings generate the contents list.
- Edit the volume, issue and footer credit in `src/data/site.ts`. The masthead year follows the build year.

- The historical plates are WebP derivatives of Project Gutenberg scans retrieved via GITenberg. The public image credits page at `image-credits/` reads the same records as the articles. Include a creator credit, source, book link and rights record with each new plate. For widths above 550 pixels, supply a 420-pixel version using the suffix `-420.webp`.
- The local Cormorant Garamond and DM Sans font files use the SIL Open Font License. License texts are included in `public/fonts/`.

## Deploy on GitHub Pages

1. Put the source in a public GitHub repository on the `main` branch to use free Pages hosting. If the deployment branch differs, edit the branch trigger in `.github/workflows/pages.yml`.
2. In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source.
3. Push to `main` or run **Deploy journal to GitHub Pages** from the Actions tab. The workflow publishes the Astro build and displays the deployment URL.

The workflow gets the origin and base path directly from GitHub Pages, so the owner and repository name need no configuration changes. Routes and asset URLs use Astro’s base path. To simulate a repository URL locally, use the same environment variables for the build and preview.

```sh
JOURNAL_SITE=https://example.github.io JOURNAL_BASE=/example-repo npm run build
JOURNAL_SITE=https://example.github.io JOURNAL_BASE=/example-repo npm run preview
```

Open `http://localhost:4321/example-repo/`. Leave `JOURNAL_BASE` unset for a root deployment.
