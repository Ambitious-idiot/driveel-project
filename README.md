# DriveEL project page

A standalone, dependency-free project page for **DriveEL: Learning to Drive from Experience**. The page is inspired by the content structure of the [Senna-2 project page](https://github.com/Ambitious-idiot/senna2-project), with original HTML and CSS.

## Preview

Open `index.html` in a browser, or serve this directory with `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Create an empty GitHub repository, such as `driveel-project`.
2. From this directory, run `git remote add origin git@github.com:YOUR_USERNAME/driveel-project.git` and `git push -u origin main`.
3. In GitHub repository settings, enable Pages from the `main` branch at `/ (root)`.

The page uses relative asset paths, so it works at a GitHub Pages project URL without a build step.

## Before public release

- Confirm that the paper figures and author information are approved for public release.
- Add the public paper and code links when they exist.
- Replace the draft BibTeX record with the final publication record.

All figures are exported from the DriveEL LaTeX project's existing PDF figures. No paper PDF or private training data is included.
