# 💰 ExpenseTracker Pro

A personal finance dashboard built with React.js, Redux Toolkit, Tailwind CSS, and Recharts.

## Features

- ➕ **Add / Edit / Delete** expenses with validation
- 📊 **Interactive Charts** — 6-month spending trend (BarChart) + category breakdown (PieChart) via Recharts
- 💾 **Local Storage** — data persists across browser sessions
- 🎯 **Budget Tracking** — set monthly & per-category budgets with progress bars
- 📋 **Category Filters** — filter expenses by category
- 📅 **Month Selector** — view expenses for any month
- 📱 **Responsive** — works on mobile and desktop

## Tech Stack

| Tech | Usage |
|------|-------|
| React 18 | UI framework |
| Redux Toolkit | State management |
| Recharts | Charts & visualizations |
| Local Storage | Persistent data |
| CSS Modules | Styling |

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js       # Overview with charts & metrics
│   ├── ExpenseList.js     # Transaction list with filters
│   ├── BudgetPage.js      # Budget management
│   └── ExpenseModal.js    # Add/Edit expense modal
├── store/
│   ├── store.js           # Redux store
│   ├── expensesSlice.js   # Expenses state & Local Storage
│   ├── budgetSlice.js     # Budget state & Local Storage
│   └── uiSlice.js         # UI state (tabs, modal, filters)
├── constants.js           # Categories, months, seed data
├── App.js                 # Root component with navigation
├── App.css                # All component styles
└── index.js               # Entry point
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

App runs at **http://localhost:3000**

## Categories

Food · Transport · Shopping · Health · Bills · Entertainment · Other

Each category has a custom color, background, and emoji icon.
