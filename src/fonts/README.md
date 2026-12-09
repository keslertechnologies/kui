# /src/fonts/README.md

## D-DIN Font Handling in @keslers/kui

We ship the D-DIN font as a **base64-encoded `@font-face`** in its own isolated file.

This is the most reliable method for a published component library.

### How to regenerate the base64 (when updating the font)

Run this command from the project root:

```bash
node -e '
  const fs = require("fs");
  const base64 = fs.readFileSync("./src/fonts/D-DIN.otf").toString("base64");
  console.log("data:font/opentype;base64," + base64);
'
```

Copy the entire output and paste it into `src/fonts/D-DIN.css`.

### File structure & usage

```css
/* src/fonts/D-DIN.css */
@font-face {
  font-family: "D-DIN";
  src: url("data:font/opentype;base64,PASTE_THE_FULL_BASE64_STRING_HERE")
    format("opentype");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}
```

This file is imported in the main stylesheet:

```css
/* src/index.css */
...
@import "./fonts/D-DIN.css";   /* ← D-DIN font */

@theme {
  --font-ddin: "D-DIN", system-ui, sans-serif;
}
```

Consumers only need this one import:

```tsx
import "@keslers/kui/styles.css";
```

The font is automatically included with zero extra setup.

## KSF (Keslers Sans Font)

KSF comes from the [`@keslers/ksf`](https://www.npmjs.com/package/@keslers/ksf) npm package (dev dependency).
`src/fonts/KSF.css` is **generated**: `npm run build:font` (run automatically by `npm run build`)
embeds the package's WOFF2 as base64, the same way D-DIN is shipped.

To update the font: `npm install -D @keslers/ksf@latest && npm run build:font`.

Use it with the `kui:font-ksf` utility (`--font-ksf: "KSF", "D-DIN", system-ui, sans-serif`).
KSF is a display face with heavy uppercase and light lowercase capitals, so write header logos in mixed case (e.g. `Kesler Technologies`) rather than all caps or `uppercase`; body text stays on D-DIN.
