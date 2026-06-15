# Syncfusion React Admin Dashboard Documentation

Welcome to the documentation for the **Shoppy** Syncfusion React Dashboard. This document provides a comprehensive guide to the application structure, component framework, data flows, and configuration.

---

## 🗺️ Project Architecture Overview

This project is a React-based single-page dashboard application built with Tailwind CSS and Syncfusion EJ2 React components. It provides a rich set of visualization pages (charts, calendars, tables) and helper widgets.

```mermaid
graph TD
    App[App.js Router] --> Navbar[Navbar Component]
    App --> Sidebar[Sidebar Navigation]
    App --> MainContent[Main Page Route Container]
    
    MainContent --> Dashboard[Ecommerce Dashboard]
    MainContent --> Management[Grids: Orders, Employees, Customers]
    MainContent --> Apps[Apps: Calendar, Kanban, Editor, ColorPicker]
    MainContent --> Charts[Charts: Line, Area, Pie, Bar, Financial, etc.]
    
    ContextProvider[(ContextProvider State)] -.->|Theme & Open States| App
    ContextProvider -.->|Theme & Open States| Navbar
    ContextProvider -.->|Theme & Open States| Sidebar
```

### Directory Structure

- **`src/`**
  - **`components/`**: Core reusable UI modules, layout units, charts, and interactive overlays.
  - **`contexts/`**: Contains React Context Provider for global state management.
  - **`data/`**: Static mock data (e.g. `dummy.js`) and asset files (e.g. avatars and product photos).
  - **`pages/`**: The primary page routes rendered by the router.
  - **`App.js`**: Root router layout setting up route points, theme selectors, and global containers.
  - **`index.js`**: React entry point mounting the root application and nesting the context provider.
  - **`index.css` & `App.css`**: Global style imports, Google fonts (Open Sans), and Syncfusion styling directives (`@import url('https://cdn.syncfusion.com/ej2/material.css')`).

---

## 🔌 Core Technologies

1. **React v17.0.2**: Core UI framework for component-driven views.
2. **React Router Dom v6.2.1**: Handles page routing (`BrowserRouter`, `Routes`, `Route`).
3. **Syncfusion EJ2 React Components**:
   - `@syncfusion/ej2-react-grids`: Interactive data tables (Orders, Customers, Employees).
   - `@syncfusion/ej2-react-schedule`: Drag-and-drop interactive Calendar.
   - `@syncfusion/ej2-react-kanban`: Kanban task board.
   - `@syncfusion/ej2-react-charts`: Data visualization charts.
   - `@syncfusion/ej2-react-dropdowns` & `@syncfusion/ej2-react-inputs`: Interactive form inputs.
   - `@syncfusion/ej2-react-richtexteditor`: HTML content editor.
4. **Tailwind CSS v3**: Tailwind styling engine for utility-first styling.
5. **React Icons**: Icons pack for sidebar and card navigation.

---

## ⚡ Global State Management

Global states are managed through the React Context API in [`ContextProvider.js`](file:///c:/Users/kk/OneDrive%20-%20BENNETT%20UNIVERSITY/Desktop/Projects/project_syncfusion_dashboard-main/src/contexts/ContextProvider.js). 

### Shared States:
- `currentColor`: Currently active primary theme color (e.g. Blue, Purple, Red, Green).
- `currentMode`: Active color theme ('Light' or 'Dark').
- `activeMenu`: Visibility toggle for the Sidebar (collapsible).
- `screenSize`: Window dimensions tracking to collapse sidebar automatically on mobile viewports (<900px).
- `isClicked`: Object mapping open states for temporary popups:
  - `cart`: Boolean
  - `chat`: Boolean
  - `userProfile`: Boolean
  - `notification`: Boolean
- `themeSettings`: Toggle status of the theme customization panel.

### State Mutators:
- `setMode(e)`: Updates light/dark mode and persists choice in `localStorage`.
- `setColor(color)`: Updates primary color and persists choice in `localStorage`.
- `handleClick(clicked)`: Activates the requested popup overlay and closes other active popups.

---

## 🧩 Components Analysis

### 1. Navigation & Layout
- **`Sidebar`**: Left navigation menu loading sidebar links dynamically from data. Implements responsive auto-closing and styles the active route using the user's selected `currentColor`.
- **`Navbar`**: Top bar with a hamburger menu button, action controls for Cart, Chat, Notifications, User Profile, and screen size listener.
- **`Footer`**: Simple copyright indicator.

### 2. Overlays & Slide-ins
- **`ThemeSettings`**: A custom configuration panel sliding from the right side of the screen. Allows switching between Light/Dark mode and choosing one of the six primary theme color palettes.
- **`Cart` / `Chat` / `Notification` / `UserProfile`**: Action-specific overlays triggered by clicking respective buttons in the Navbar.

### 3. Visual Utilities
- **`Button`**: Customizable button rendering dynamically using tailwind styles, accepting color, background color, text size, and borders.
- **`Header`**: Standard title component rendering page labels and titles consistently.
- **`ChartsHeader`**: Specialized header style customized for charts pages.

---

## 📄 Pages Directory

### 🚀 Ecommerce (Dashboard)
The primary route. Renders high-level sales and operational widgets:
- Earnings banner with a modern hero pattern.
- Multi-card grids displaying sales percentages, products, and metrics.
- Revenue update analytics combining the **SparkLine** chart and **Stacked** chart.
- Yearly sales metrics using a **Pie** accumulation chart.
- Lists for **Recent Transactions**, **Sales Overview**, **Weekly Stats**, and **MedicalPro Branding**.

### 📋 Grids (Management Pages)
- **Orders**: Lists historical transaction orders. Enables Excel and PDF export features, paging, context menus, and inline editing.
- **Employees**: Lists personnel directories with user cards.
- **Customers**: Lists client details with active bulk deletion toolbar items and selection columns.

### 🛠️ Interactive Apps
- **Calendar**: Complete scheduler supporting Day, Week, Month, and Agenda layouts. Integrated with a mini date picker sidebar.
- **Kanban**: Drag-and-drop task workflow organizer dividing tasks into "Open", "In Progress", "Testing", and "Close".
- **Editor**: Fully functional rich text WYSIWYG editor containing toolbar controls for HTML injection, formatting, link embedding, and image editing.
- **Color Picker**: Features inline color palettes and custom color preview panels.

### 📊 Analytics (Charts)
- **Line**: Time-series revenue projections.
- **Area**: Inflation/progress charts.
- **Bar**: Categorical comparisons.
- **Pie**: Distribution slices.
- **Financial**: High-low stock charts.
- **ColorMapping**: Interactive color-range highlights.
- **Pyramid**: Funnel distributions.
- **Stacked**: Aggregated data comparisons.
