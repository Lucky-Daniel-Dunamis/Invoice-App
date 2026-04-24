# Invoice App

A modern invoice management application built with React, TypeScript, and Vite. Features include creating, editing, and managing invoices with a clean, responsive design supporting both light and dark themes.

## Features

- **Invoice Management**: Create, edit, and delete invoices
- **Status Tracking**: Track invoice statuses (draft, pending, paid)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes
- **Form Validation**: Comprehensive validation for all invoice fields
- **Local Storage**: Persists data in browser local storage
- **Accessibility**: Built with accessibility best practices

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules with CSS Variables
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **ID Generation**: UUID

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx       # Button component
│   ├── InvoiceCard.tsx  # Invoice list item
│   ├── InvoiceForm.tsx  # Invoice creation/editing form
│   ├── Layout.tsx       # Main layout wrapper
│   ├── Modal.tsx        # Confirmation modal
│   ├── Sidebar.tsx      # Navigation sidebar
│   └── StatusBadge.tsx  # Status indicator
├── context/             # React contexts
│   ├── InvoiceContext.tsx
│   └── ThemeContext.tsx
├── pages/               # Page components
│   ├── InvoiceDetailPage.tsx
│   └── InvoiceListPage.tsx
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── assets/              # Static assets
```

## Usage

- **View Invoices**: Browse all invoices on the main page
- **Create Invoice**: Click "New Invoice" to create a new invoice
- **Edit Invoice**: Click on an invoice card or use the "Edit" button on the detail page
- **Mark as Paid**: Use the "Mark as Paid" button for pending invoices
- **Filter Invoices**: Filter by status (draft, pending, paid)
- **Toggle Theme**: Use the theme toggle in the sidebar

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
