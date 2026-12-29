# Portfolio of Kossi Noumagno

Source of <https://dave-kossi.github.io/kossi-NOUMAGNO/>. Static site: no framework and no build step.

| Path | Content |
|---|---|
| `index.html` | All the text and the charts (inline SVG) |
| `assets/css/style.css` | Layout, colours and type |
| `assets/js/main.js` | Menu, project filter, image viewer, Lorenz simulation |
| `photo.jpg` | Portrait, at the root of the repository (initials are shown if it is missing) |
| `assets/img/` | Project figures |
| `assets/fonts/` | DM Sans and Space Grotesk (SIL Open Font License) |

Preview locally with `python -m http.server`, then open <http://localhost:8000>.

A push to `main` publishes the site through `.github/workflows/jekyll-gh-pages.yml`.
