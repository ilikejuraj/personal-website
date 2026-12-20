# jurajpovinec.com

This is the code for my personal site, [jurajpovinec.com](https://jurajpovinec.com).

## Stack

The site is built using Astro, uses plain CSS, bun as the package manager, and Vercel as the hosting provider.

## Running it locally

You need Bun and Node.js 22.23.4 or newer.

```sh
bun install
bun run dev
```

The dev server runs at `http://localhost:4321`.

| Command                | What it does                                            |
| :--------------------- | :------------------------------------------------------ |
| `bun run dev`          | Starts the dev server                                   |
| `bun run build`        | Type checks the code, then builds the site into `dist/` |
| `bun run preview`      | Serves the build from `dist/`                           |
| `bun run format`       | Formats the code with Prettier                          |
| `bun run format:check` | Checks the formatting without changing any files        |

## Deployment

Vercel builds and deploys the site from GitHub.
Each push to `main` updates jurajpovinec.com, and every other branch gets a preview deployment.
On every pull request and every push to `main`, GitHub Actions checks the formatting and runs the build.
Dependabot opens weekly pull requests that update the dependencies and GitHub Actions.

## Credits

The Austrian flag emoji on the home page is Twemoji art, © Twitter, Inc and other contributors,
licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
It comes from the Twemoji Country Flags font in
[country-flag-emoji-polyfill](https://github.com/talkjs/country-flag-emoji-polyfill),
subset the Austrian flag (`src/assets/fonts/twemoji-flag-at.woff2`).

The technology icons come from [Simple Icons](https://simpleicons.org), released under CC0.
The logos are trademarks of their owners.
