# Riley Hinkson — Portfolio

Personal portfolio site for Riley Hinkson, IT Field Service Technician in Pittsburgh, PA.
Plain HTML, CSS and a little JavaScript, hosted on GitHub Pages. No build step.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page: intro, about and experience, projects, certifications, services, contact |
| `irongate.html` | Project IronGate homelab case study |
| `resume.html` | Full web resume: experience, certifications, skills, field background, education. Has a print / save-as-PDF button |
| `images/riley.jpg` | Profile photo |
| `css/style.css` | All styling for every page. Colors are set at the top in `:root` |
| `js/main.js` | Mobile menu, theme button, scroll fade-ins, footer year |
| `js/theme.js` | Picks the light or dark theme before the page shows |
| `favicon.svg` | "RH" browser tab icon |

## Common edits

- **Add a certification:** in `index.html`, find `<!-- CERTIFICATIONS -->`, then copy one of
  the roadmap `<article class="card">` blocks and change the text. Badge styles:
  `badge-ok` (green, done), `badge-warn` (amber, next/in progress), `badge-info` (blue, planned).
- **Add a project:** copy one of the cards under `<!-- PROJECTS -->`.
- **Change colors:** edit the variables at the top of `css/style.css`. The first `:root` block
  is the dark theme (black and orange); the `:root[data-theme="light"]` block right below it is
  the light theme. `--accent` is the orange used for blocks and buttons, `--accent-text` is the
  orange used for links and small text.
- **Themes:** the site follows the visitor's device setting, and the sun/moon button in the
  header switches and remembers their choice. `js/theme.js` sets the theme before the page paints.
- **Give a section the tinted panel background:** add `class="band"` to its `<section>`.
  Alternate banded and plain sections so the panels don't run together.
- **After editing `css/style.css` or the `js/` files:** bump the `?v=17` number on the
  stylesheet and script lines in all three HTML pages (for example to `?v=18`). Browsers keep
  old copies of those files, and the new number makes them fetch the fresh ones.
- **Change the profile photo:** replace `images/riley.jpg` with a new square image
  that has the same file name.
