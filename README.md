<p align="center">
  <a href="https://sandipgudle121.github.io/promptfolio/">
    <img src="assets/promptfolio-social.svg" alt="Promptfolio — curated AI image prompts, ready to copy" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://sandipgudle121.github.io/promptfolio/"><strong>🌐 Visit the Promptfolio website →</strong></a>
</p>

<p align="center">
  A hand-curated library of copy-ready AI image-generation and photo-editing prompts.
  Search, filter, copy, share, and create with your favorite AI tools.
</p>

---

## ✨ What you can do

- Explore prompts for portraits, photo restoration, photo effects, illustration and 3D, posters, and product or interior scenes.
- Search the catalog (multi-word search) and filter by category, or open a dedicated category page.
- Copy a prompt, or share a direct link to it, and adapt it for tools such as Gemini or ChatGPT.
- Read every prompt directly on the page. The full text is in the HTML, so it works without JavaScript.

## 🧭 Table of contents

- [How the site is built](#how-the-site-is-built)
- [Add or edit a prompt](#add-or-edit-a-prompt)
- [Validate changes](#validate-changes)
- [One-time image rename](#one-time-image-rename)
- [Add sample images](#add-sample-images)
- [Deploy with GitHub Pages](#deploy-with-github-pages)
- [Getting more visitors](#getting-more-visitors)
- [Contributing](#contributing)
- [About the project](#about-the-project)

## How the site is built

The site is plain HTML, CSS, and JavaScript, with one small build step.

| File | Role |
| --- | --- |
| `js/prompts-data.js` | Source of truth for prompts. Used at build time only. |
| `scripts/categories.json` | Category names, page titles, intros, and tips. |
| `scripts/build.cjs` | Generates `index.html`, one page per category, `privacy/index.html`, `sitemap.xml`, and `robots.txt`. |
| `js/script.js` | Adds filtering, copy and share buttons, expand/collapse, theme, and analytics. |
| `css/styles.css` | All styles. |

**Do not edit the generated files by hand.** Change the data or the template in `scripts/build.cjs`, then run `node scripts/build.cjs` (Node.js 18 or newer).

## Add or edit a prompt

1. Add an object to the array in `js/prompts-data.js`:

```js
{
  title: "Short name for the prompt",
  tag: "Studio portrait",
  category: "Portraits",
  image: "assets/samples/short-name.jpg",
  badge: "Featured",
  needsPhoto: true,
  note: "Optional heads-up shown on the card (not copied).",
  text: "The complete prompt text a person will copy."
}
```

2. Run `node scripts/build.cjs`.
3. Commit the changed data **and** the generated pages.

Required: `title`, `tag`, `category`, `text`. Optional: `image`, `badge`, `needsPhoto`, `note`.

Categories are defined in `scripts/categories.json`: `Portraits`, `Restore & Enhance`, `Photo Effects`, `Illustration & 3D`, `Posters & Design`, and `Product & Interior`. To add a category, add an entry there with a unique `slug`, a page title under 65 characters, a description under 165 characters, a short intro, and three tips. Aim for at least three prompts per category so its page has real content.

`Featured` is a manual editorial label, not a popularity metric. Use `needsPhoto: true` when the prompt expects an uploaded reference photo.

## Validate changes

```powershell
node scripts/build.cjs --check
powershell -ExecutionPolicy Bypass -File scripts/check-seo.ps1
```

`check-seo.ps1` also runs the build check. It verifies the sitemap, canonical and social tags, structured data, prompt categories, every sample image path (case-sensitive, like GitHub Pages), and that every prompt appears in the HTML. GitHub Actions runs it on every push and pull request (`.github/workflows/check.yml`).

## One-time image rename

GitHub Pages treats `Photo.JPEG` and `photo.jpg` as different files, while Windows does not. Sample images must be lowercase with a `.jpg` extension. If your existing files in `assets/samples/` still have capitals or `.jpeg`, run this once from the repository root:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/rename-images.ps1
```

## Add sample images

Put images in `assets/samples/` using lowercase kebab-case names ending in `.jpg`, then set the prompt's `image` path. Compress images for the web (about 1000 px wide and under 200 KB is plenty for a card). If an image fails to load, the card shows a plain placeholder with the prompt title.

## Deploy with GitHub Pages

1. Keep the generated files, `404.html`, `css/`, `js/`, and `assets/` at the repository root.
2. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
3. Open the published site and confirm the homepage and a category page load.

If the repository owner or name changes, update `SITE` and `REPO` at the top of `scripts/build.cjs`, run the build, and update the URLs in `scripts/check-seo.ps1`.

`.nojekyll` is included so GitHub Pages serves the files exactly as they are.

## Getting more visitors

Good pages help, but traffic also depends on being found and shared. In order of impact:

1. **Submit the sitemap.** Add the site in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), then submit `https://sandipgudle121.github.io/promptfolio/sitemap.xml`. Note that crawlers only read `robots.txt` at the root of a host, so the copy in this project folder is not used on a `github.io/promptfolio` URL. The sitemap submission is what counts.
2. **Publish steadily.** Add a few new prompts each week. Every new prompt adds searchable text and a reason to return.
3. **Share prompt cards where people look for prompts.** Post a sample image with the prompt (or a link to its `#anchor`) on Pinterest, Instagram, X, Reddit communities for AI art, and short-video platforms. The **Share** button on each card copies that link.
4. **Earn links.** Add the site to your GitHub profile and repository description, add repository topics such as `ai-prompts`, `image-prompts`, and `gemini`, and ask creators you know to link to a category page.
5. **Consider a custom domain** later. It makes the site easier to remember and keeps your search ranking if you ever move hosting.
6. **Watch the data.** In Search Console, look at which queries bring impressions and write more prompts around them.

## Contributing

Prompt suggestions and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and the prompt-submission issue template for quality and testing guidelines.

## About the project

- Promptfolio is not affiliated with Google or OpenAI.
- Search, filters, theme selection, copying, and sharing run in the browser; there is no backend.
- Google Analytics loads on every visit. See `/privacy/` for details.
- `Featured` reflects manual editorial selection, not visitor behavior.
