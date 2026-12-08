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
| `js/main.js` | Mobile menu, scroll fade-ins, footer year |
| `favicon.svg` | "RH" browser tab icon |

## Common edits

- **Add a certification:** in `index.html`, find `<!-- CERTIFICATIONS -->`, then copy one of
  the roadmap `<article class="card">` blocks and change the text. Badge styles:
  `badge-ok` (green, done), `badge-warn` (amber, next/in progress), `badge-info` (blue, planned).
- **Add a project:** copy one of the cards under `<!-- PROJECTS -->`.
- **Change colors:** edit `--accent` and the related variables at the top of `css/style.css`.
  The dark-mode colors are in the `prefers-color-scheme: dark` block right below.
- **Change the profile photo:** replace `images/riley.jpg` with a new square image
  that has the same file name.
