# Financial Education Module Builder

A drag-and-drop interactive course builder for financial literacy content. Built with React, TypeScript, TipTap, dnd-kit, and Zustand — runs entirely in the browser, no backend required.

---

## Features

### Editor
- **Block-based editor** — Notion-style drag-and-drop interface
- **Slash command menu** — Type `/` in any Text or Heading block to insert blocks instantly
- **Drag-and-drop reordering** — Grab the handle on any block and reorder
- **50-step undo / redo** — Full history via Zustand (`Ctrl+Z` / `Ctrl+Y`)
- **Auto-save** — Persists to localStorage on every change

### Block Types (12)

| Block | Description |
|---|---|
| Heading | H1 / H2 / H3 with inline level switcher |
| Text | Rich text — bold, italic, bullet and ordered lists |
| Quiz | Multiple choice with answer reveal and explanation |
| Calculator | EMI / SIP / Compound Interest — sliders + live charts |
| Callout | Info, Warning, Success, Danger variants |
| Tip | Pro-tip / insight highlight |
| Key Term | Term + definition card |
| Badge | Achievement badge with Framer Motion animation |
| Progress | Animated progress bar with custom label and color |
| Image | Image embed with caption |
| Video | YouTube embed (auto-converts watch URL to embed) |
| Divider | Visual separator |

### Preview & Export
- **Live preview panel** — Sidebar preview updates in real time while editing
- **Responsive device toggles** — Desktop / Tablet / Mobile
- **PDF export** — Prints the full module as a clean A4 document
- **JSON export / import** — Save and load modules as portable JSON files

### Templates
One-click pre-built lessons — loads instantly, fully editable:

| Template | Blocks | Covers |
|---|---|---|
| 📈 Mutual Funds Basics | 14 | NAV, SIP calculator, quiz, badge |
| 🏖️ Retirement Planning | 13 | Compounding, EPF, NPS, quiz |
| 🛡️ Emergency Fund Setup | 12 | Liquid funds, step-by-step guide, quiz |
| 🔒 Insurance 101 | 13 | Term, health, premium, quiz |

### UI
- **Dark / Light mode** — Full theme toggle via CSS variables
- **Keyboard shortcuts** — `Ctrl+Z` undo, `Ctrl+Y` / `Ctrl+Shift+Z` redo
- **Clean minimal design** — Subtle borders, indigo accent, smooth transitions

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite |
| Rich Text Editor | TipTap |
| Drag and Drop | dnd-kit |
| State + History | Zustand |
| Animations | Framer Motion |
| Charts | Recharts |
| Styling | Tailwind CSS v4 + inline styles |
| Icons | Lucide React |
| PDF | react-to-print |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:5173` in your browser.

---

## How to Use

### Adding Blocks
Three ways to add a block:
- Type `/` in any **Text** or **Heading** block → slash menu appears
- Hover any block → click the **+** button between blocks
- Click **+ Add Block** at the bottom of the canvas

### Slash Command
```
/heading    → Heading block
/text       → Rich text block
/quiz       → Quiz block
/calc       → Calculator block
/callout    → Callout block
/tip        → Tip block
/key        → Key Term block
/badge      → Achievement badge
/progress   → Progress tracker
/image      → Image block
/video      → YouTube embed
/divider    → Divider
```
`↑↓` to navigate · `Enter` to insert · `Esc` to close

### Templates
Toolbar → **Templates** → pick a lesson → loads all blocks instantly.

### Export
| Button | Action |
|---|---|
| Download icon | Export module as JSON |
| Upload icon | Import module from JSON |
| PDF icon | Export as printable A4 PDF |

### Keyboard Shortcuts
| Shortcut | Action |
|---|---|
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Ctrl+Shift+Z` | Redo (alternate) |
| `/` | Open slash command menu |
| `Esc` | Close slash menu |
| `↑↓` | Navigate slash menu |
| `Enter` | Insert selected block |

---

## Project Structure

```
src/
  components/
    blocks/         12 block components (Heading, Text, Quiz, Calculator...)
    editor/         EditorCanvas, BlockCard, SlashMenu, AddBlockMenu
    preview/        Live preview panel with device toggles
    ui/             Toolbar, TemplatesModal, PDFExport
  store/            Zustand store — blocks, history, theme, import/export
  types/            TypeScript interfaces for all block types
  lib/              utils (formatCurrency, generateId), templates data
```

---

## Resume Bullets

- Built a Notion-style block editor with 12 block types including interactive financial calculators (EMI, SIP, Compound Interest) with live Recharts visualizations
- Implemented slash command menu (`/`), 50-step undo/redo with keyboard shortcuts, drag-and-drop reordering via dnd-kit, and animated live preview with Desktop/Tablet/Mobile device toggles
- Added 4 pre-built financial lesson templates, PDF export via react-to-print, JSON import/export, YouTube video embed, auto-save to localStorage, and dark/light theme toggle
