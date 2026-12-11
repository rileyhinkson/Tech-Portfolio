# Riley Hinkson — Portfolio

Personal portfolio site for Riley Hinkson, IT Field Service Technician in Pittsburgh, PA.
Plain HTML, CSS and a little JavaScript, hosted on GitHub Pages. No build step.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page: hero, a Project IronGate preview, and an experience and certifications snapshot |
| `about.html` | Background story, full experience timeline, and skills |
| `projects.html` | All projects, with IronGate featured at the top |
| `irongate.html` | Project IronGate case study, split into tabs (Overview, Architecture, Storage, Operations, Field notes, Roadmap) |
| `certifications.html` | Earned certifications, Dell DSP authorizations, and the learning path |
| `services.html` | Freelance services |
| `resume.html` | Full web resume. Has a print / save-as-PDF button |
| `contact.html` | Email, GitHub, LinkedIn, and Credly links |
| `css/style.css` | All styling for every page. Colors and fonts are set at the top in `:root` |
| `js/main.js` | Mobile menu, theme button, case study tabs, footer year |
| `js/theme.js` | Picks the light or dark theme before the page shows |
| `images/` | Photos. `images/riley.jpg` is the profile photo |
| `favicon.svg` | "RH" browser tab icon |

Every page has the same header, the same orange "Let's talk" call to action at the bottom,
and the same footer. There is no build step, so a change to the menu, the call to action or
the footer has to be made in all eight HTML files.

## Design rules

- **Fonts:** two only, loaded from Google Fonts in each page's `<head>`: Roboto for text,
  Roboto Mono for small labels, tags and data.
- **Colors:** `css/style.css` starts with an orange scale and a gray scale, made with a tint
  and shade generator from the brand orange `#ff5b14` and the brand black `#0a0a0a`. Use
  colors from those scales only, so everything stays consistent.
- **Themes:** dark is the default. The header always contrasts the page: white header on the
  dark theme, black header on the light theme. The site follows the visitor's device setting,
  and the sun/moon button in the header switches and remembers their choice.
- **Layout:** every two-column layout is an even 50:50 split (`.split`, `.grid-2`).
- **Photos:** every photo sits in a 16:9 frame. Put one or several `<img>` tags inside a
  `<div class="frame">` (or `<div class="card-photos">` at the top of a card), and they share
  the frame in equal columns.

## Common edits

- **Add a certification:** in `certifications.html`, copy one of the roadmap
  `<article class="card">` blocks and change the text. Badge styles: `badge-ok` (green, done),
  `badge-warn` (amber, in progress), `badge-info` (orange, planned).
  If it is a headline certification, also update the snapshot list on `index.html`.
- **Add a project:** copy one of the cards in the `grid-2` on `projects.html`.
- **Add a tab to the case study:** in `irongate.html`, add a link to the `.tabs` row
  (`<a href="#new-tab">New tab</a>`) and a matching
  `<section class="tab-panel" id="new-tab">` below the others.
- **Change colors:** edit the variables at the top of `css/style.css`. The first `:root` block
  holds the color scales; the next two map them onto the dark theme and the light theme.
- **Give a section the tinted panel background:** add `class="band"` to its `<section>`.
  Alternate banded and plain sections so the panels don't run together.
- **After editing `css/style.css` or the `js/` files:** bump the `?v=20` number on the
  stylesheet and script lines in all eight HTML pages (for example to `?v=21`). Browsers keep
  old copies of those files, and the new number makes them fetch the fresh ones.
- **Change the profile photo:** replace `images/riley.jpg` with a new square image
  that has the same file name.
