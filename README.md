[![GitLab](https://img.shields.io/badge/GitLab-FC6D26?logo=gitlab&logoColor=white)](https://gitlab.com/keslers/kui)
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/keslertechnologies/kui)
[![npm version](https://img.shields.io/npm/v/@keslers/kui.svg)](https://www.npmjs.com/package/@keslers/kui)
[![npm downloads](https://img.shields.io/npm/dm/@keslers/kui.svg)](https://www.npmjs.com/package/@keslers/kui)
[![license](https://img.shields.io/npm/l/@keslers/kui)](https://www.npmjs.com/package/@keslers/kui)

<img src="https://gitlab.com/keslers/kui/-/raw/main/kui.png" alt="KUI" width="200" />

# @keslers/kui

A hyper-opinionated React component library built with Tailwind v4 and shadcn/ui.

## Installation

```bash
npm install @keslers/kui
```

## Usage

Import the stylesheet once in your entry file:

```tsx
import "@keslers/kui/styles.css";
```

Then use components:

```tsx
import { Layout, Header, Footer } from "@keslers/kui";

function App() {
  return (
    <Layout
      header={<Header logo="ACME" navItems={[{ label: "About", href: "/about" }]} />}
      footer={<Footer copyright={{ companyName: "ACME INC", companyUrl: "https://acme.com" }} />}
    >
      <main>Hello, World!</main>
    </Layout>
  );
}
```

## Components

- **Header** — Sticky nav bar with logo, nav items, and a mobile drawer
- **Footer** — Bottom bar with links, social icons, copyright, and optional version
- **Sidebar** — Vertical nav with section titles, active states, and collapsible nesting
- **Layout** — Flex wrapper composing Header, content, and Footer
- **IconWithBadge** — Icon button with a numeric badge (e.g. cart)

See [Storybook](https://gitlab.com/keslers/kui) for full prop documentation and live examples.

## Development

```bash
git clone https://github.com/keslertechnologies/kui.git
npm install
npm run storybook  # component explorer at localhost:6006
```

## License

ISC
