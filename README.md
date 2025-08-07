# Custom Admin Panel

A comprehensive admin panel built with React, TypeScript, and Tailwind CSS, featuring code splitting, lazy loading, and optimized performance.

## Features

- **Code Splitting & Lazy Loading**: Implemented throughout the project for optimal performance
- **Product Catalog**: Comprehensive product management with category-based filtering
- **Dashboard**: Analytics dashboard with charts and metrics
- **Responsive Design**: Fully responsive layout with sidebar navigation
- **JSON Server**: Mock backend with db.json for development

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx
│   ├── Profile.tsx
│   ├── ApplicantDetailsModal.tsx
│   ├── BarChartComponent.tsx
│   └── TabbedBarChartComponent.tsx
├── pages/
│   ├── Dashboard.tsx
│   └── ProductCatalog.tsx
├── services/
│   └── api.ts
├── utils/
│   └── formatters.ts
├── types/
│   └── index.ts
├── context/
│   └── AppContext.tsx
├── App.tsx
└── db.json
```

## Installation

```bash
npm install
```

## Usage

### Start JSON Server (Backend)
```bash
npm run server
```

### Start React App (Frontend)
```bash
npm start
```

The JSON server will run on http://localhost:3001 and the React app on http://localhost:3000.

## Features

### Product Catalog
- **Categories**: Electronics, Wearables, Clothing, Photography, Furniture, Gaming
- **Filtering**: Search, category, brand, status, price range
- **Updated Category Images**: More representative images for each category
- **Lazy Loading**: All route components are lazy loaded for optimal performance

### Dashboard
- **Metrics**: Clicks, details page views, add to carts, sales commission, conversion rate, earnings per click
- **Charts**: Bar charts, tabbed bar charts
- **Responsive**: Fully responsive layout

## Technology Stack

- **React**: 18.x
- **TypeScript**: 5.x
- **Tailwind CSS**: 3.x
- **React Router**: 6.x
- **React Context**: For state management
- **React Lazy**: For lazy loading
- **React Suspense**: For loading states
- **JSON Server**: For mock backend

## Available Scripts

- `npm start` - Start React development server
- `npm run server` - Start JSON server for mock backend
- `npm run build` - Build for production
- `npm test` - Run tests


