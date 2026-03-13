# @keslers/kui

Kesler Technologies UI Component Library (shadcn/ui-inspired, Tailwind CSS v4).

## Isolation Strategy

This library uses isolated styling to prevent collisions:

- **Prefix**: All Tailwind classes are prefixed with `kui:` (e.g., `kui:bg-primary`).
- **Namespacing**: CSS variables are namespaced with `--kui-` (e.g., `--kui-primary`).

## Installation

```bash
npm install @keslers/kui
```

## Usage

### 1. Import Styles

Import the library's CSS in your main entry file (e.g., `main.tsx`).

> Import this **AFTER** your global styles to ensure the CSS cascade allows `kui-` utilities to take precedence.

```typescript
import "./index.css"; // Your app's globals
import "@keslers/kui/styles.css"; // Kui styles
```

### 2. Integration

Wrap your app with `UIProvider` (optional, for router integration):

```tsx
import { UIProvider, Header, Button, Heading } from "@keslers/kui";
import { Link as RouterLink } from "react-router-dom";

const Link = ({ href, ...props }: any) => <RouterLink to={href} {...props} />;

function App() {
  return (
    <UIProvider config={{ linkComponent: Link }}>
      <Header navItems={[{ label: "Home", href: "/" }]} />
      <main className="kui">
        {" "}
        {/* wrapper ensures CSS variables are scoped */}
        <Heading size="h1">Welcome</Heading>
        <Button>Click Me</Button>
      </main>
    </UIProvider>
  );
}
```

## Development

```bash
npm run dev      # Start dev server
npm run build    # Build library
npm run storybook # Start storybook
```
