# ishaanbarrett.com

Personal website of Ishaan Barrett, built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages. Pushing to `main` deploys it automatically through `.github/workflows/jekyll.yml` (it goes live a few minutes after the push).

## Editing the content

All of the words on the site live in the `_data/` folder, one file per section. You never need to touch HTML to add or change content.

| To change… | Edit this file |
|---|---|
| Name, one-liner, About paragraph, email, LinkedIn, resume link, clock location | `_data/profile.yml` |
| 01 Experience (jobs, titles, Details bullets) | `_data/experience.yml` |
| 02 Research (fellowships) | `_data/research.yml` |
| 03 Talks | `_data/talks.yml` |
| 04 Writing (publications, columns, groups) | `_data/publications.yml` |
| 05 Education | `_data/education.yml` |
| 06 Skills | `_data/skills.yml` |

Each file starts with comments explaining its fields. Entries appear on the page in the same order as in the file.

**To add something**, copy an existing entry (everything from its `- ` line down to the next one), paste it where you want it to appear, and change the text.

**YAML tips**
- Indentation matters: use spaces, never tabs, and line new entries up with the ones around them.
- Put text in double quotes if it contains a colon (`:`), starts with a symbol, or is only a number. Example: `title: "Fast Justice: The Court Enabling Trump"`.
- To remove an optional field (like `url` or `details`), delete the whole line.

**To update the resume**, add the new PDF to `assets/` and change `resume:` in `_data/profile.yml` to its path, e.g. `/assets/Barrett_Resume_2026.pdf`.

**To change the headshot**, replace `assets/images/avatar.jpg` (a square image, about 160×160 px).

## Design and code

- `index.html`: the page template. It reads everything from `_data/` and lays it out.
- `assets/css/site.css`: styles. The colours are defined once at the top under `:root`.
- `assets/js/site.js`: the live clock and back-to-top link.
- `cv/`, `publications/`, `talks/`, `contact/`: redirects from the old site's addresses, so old links keep working.

## Previewing locally (optional)

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
