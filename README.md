# notspydrr — Official Portfolio

Welcome to the official portfolio website of notspydrr. This site showcases selected video editing projects, creative services, and visual storytelling, with project and contact information in one place.

Built with React, Vite, Motion for React, and Lucide icons, the site is designed for GitHub Pages. The sample projects, profile details, and social links are placeholders; the example cards are concept studies, not client work or claimed credits. Local SVG artwork keeps thumbnails independent of an image CDN. No sample video is included; the video viewer explains how to connect one.

## Run locally

Requires Node.js 22 or newer and pnpm 11.

    pnpm install
    pnpm dev

Vite prints the local development URL. To check the production bundle locally:

    pnpm build
    pnpm preview

## Customize the site

Start with src/data/siteConfig.js. Change the editor name, brand name, initials, hero eyebrow, heading and description, contact email, social profile URLs, showreel video, and the hero, portrait and showreel artwork. Leave a social URL empty to hide that link.

Replace src/assets/profile-placeholder.svg with a portrait or update profileImage to an imported image. Use an optimized WebP or AVIF photo for faster loading, and write a suitable alt description in src/App.jsx.

The about text and the editable years/projects placeholders are in src/App.jsx. Update those with accurate details before publishing.

## Add or edit projects

Edit the array in src/data/projects.js. Each project supports id, title, category, categoryLabel, description, year, thumbnail, videoUrl, featured and shape.

    {
      id: "my-film",
      title: "MY FILM",
      category: "CINEMATIC",
      categoryLabel: "CINEMATIC EDIT",
      description: "A short, accurate description.",
      year: "2026",
      thumbnail: myThumbnail,
      videoUrl: "./media/my-film.mp4",
      featured: true,
      shape: "wide"
    }

Allowed filter categories are CINEMATIC, GAMING, COMMERCIAL, REELS, and MOTION GRAPHICS. Shape can be wide, tall, or square. Put local thumbnails in src/assets/ and import them at the top of projects.js. Add videos under public/media/ and use a relative URL such as ./media/my-film.mp4; this works at a GitHub Pages repository path as well as on a local preview.

The project card opens a video lightbox. When videoUrl is set, it uses the browser’s HTML video controls; without a video, the lightbox explains how to connect one. The showreel is configured separately using showreelVideo and showreelPoster in src/data/siteConfig.js.

## Contact form

The form checks required name, email and message fields, then opens the visitor’s email application with the project details pre-filled. It does not pretend to send data to a server. Replace contactEmail with an inbox you control. A browser with no configured email application may not open a compose window.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its main branch. The included Actions workflow installs the locked pnpm dependencies, builds the site and publishes dist on every push to main.
2. In the repository, open Settings → Pages.
3. Under Build and deployment, select GitHub Actions as the source.
4. Open the Actions tab and wait for Deploy portfolio to GitHub Pages to finish.
5. Open the published URL shown in the Pages settings or deployment run.

For a new local clone, install dependencies with pnpm install. For later changes, run pnpm build, commit and push to main; Actions publishes the update. You can also start a run from Actions → Deploy portfolio to GitHub Pages → Run workflow.

Vite uses base: "./" so bundled images, fonts and scripts resolve under the repository’s Pages subpath. The workflow uses GitHub’s Pages artifact flow (configure-pages, upload-pages-artifact and deploy-pages).

## Included structure

    .
    ├── .github/workflows/deploy.yml
    ├── public/
    │   ├── 404.html
    │   ├── favicon.svg
    │   └── og-cover.svg
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   ├── data/
    │   ├── assets/
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── package.json
    └── vite.config.js

