# DrumZ

DrumZ is a little drum kit simulator for the browser, built with [Next.js](https://nextjs.org) and React. Click the pads or play them with your keyboard.

[![DrumZ](https://yt-embed.herokuapp.com/embed?v=PAHC2u6xGlg)](https://youtu.be/PAHC2u6xGlg "DrumZ ReactJS drums application")

## Keyboard shortcuts

| Key | Pad        |
| --- | ---------- |
| `v` | Kick       |
| `d` | Snare      |
| `f` | Hi Tom     |
| `g` | Middle Tom |
| `h` | Low Tom    |
| `e` | Hi Hat     |
| `r` | Crash      |
| `y` | Ride       |

Browsers block audio until you interact with the page, so the kit appears after a click on **Start**.

## Develop

Requires Node.js 22.12 or later (Node 20 is end-of-life, and Vitest 5 needs 22.12+).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | Description                                            |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Start the dev server                                   |
| `npm run build`     | Static export to `out/` (serve it with any web server) |
| `npm run typecheck` | Type-check with TypeScript                             |
| `npm run lint`      | Lint with [Biome](https://biomejs.dev)                 |
| `npm run format`    | Format with Biome                                      |
| `npm test`          | Run the tests with Vitest                              |

## Project structure

- `src/app`: Next.js App Router (layout, page, web app manifest, icons, global styles)
- `src/components`: the UI components and their tests
- `public/sounds`: the drum samples (`.wav`)
