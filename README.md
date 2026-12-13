# Varsha R A portfolio

The site is a static multi-page portfolio. The dependency-free Node.js generator uses shared templates in `site/build.mjs` and profile and project content in `site/content.mjs`. The generated HTML contains all page content, including navigation, for browsers with JavaScript disabled.

## Preview

From the repository root: 

```sh
node site/build.mjs
mkdir -p /tmp/varsha-serve
node site/build.mjs /tmp/varsha-serve/portfolio
python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/varsha-serve
```

Use a fresh preview directory if an older setup uses a symlink named `portfolio`. Open [the portfolio preview](http://127.0.0.1:8765/portfolio/). Rerun the generator against the preview directory after changes. The export copies only HTML, styles, JavaScript, favicon, optimized portrait images, and the public resume.

## GitHub Pages

Generate a fresh export with `node site/build.mjs /absolute/path/to/export`. Review that staging directory before publishing. The root resume PDF and source photo are excluded by `.gitignore`. The site publishes the supplied PDF unchanged from `resume/Varsha_R_A_Resume.pdf`. This copy includes the contact details printed in the original. The build copies the file as-is when exporting the site.

After Varsha approves publishing, use the generated directory as the Pages artifact or publish its contents to the root of the designated Pages branch. Keep `.nojekyll`. GitHub Pages will serve each directory's `index.html` directly. All page and asset links use relative paths. The canonical and Open Graph URLs point to Varsha's existing GitHub Pages project URL.

See [PLAN.md](./PLAN.md) for the reference comparison and [PROGRESS.md](./PROGRESS.md) for validation details.
