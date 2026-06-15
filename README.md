# ⚡ Shoppy — Next-Gen Syncfusion React Admin Dashboard

Shoppy is a premium, high-performance administrative panel and e-commerce analytics dashboard. Built using **React**, **Tailwind CSS**, and **Syncfusion EJ2**, this dashboard is designed with a premium dark mode look, glassmorphism overlays, fluid translations, and native Indian currency (INR/₹) and location support.

![Shoppy Banner](https://i.ibb.co/W6g39w3/image.png)

---

## ✨ Features Spotlight

### 🎨 Visual & UX Excellence
- **Unified Dark Mode**: Seamless theme transitioning across all interactive grids, tables, and utility widgets.
- **Glassmorphic Overlays**: Dropdowns and side navigation panels (Cart, Chat, Notifications, User Profiles) feature soft backdrop blurs (`backdrop-blur-sm`) and deep shadow definitions (`shadow-2xl`).
- **Fluid Micro-interactions**: Hover scaling (`hover:scale-110`), logo spins, color-palette shifts, and smooth slide-in active sidebar menus (`hover:translate-x-1.5`).
- **Color Customization**: A sliding Theme Configurator allowing users to select six different primary color presets alongside light/dark background settings.

### 💼 High-Performance Widgets
- **Interactive Grids**: Paged, sorted, and filterable directories (Orders, Employees, Customers) with built-in export triggers (Excel, CSV, PDF).
- **Calendar & Scheduler**: Full-featured drag-and-drop scheduling system supporting Day, Week, Month, and Agenda layouts.
- **Kanban Task Board**: Card-based task manager supporting fluid status transfers (Open, In Progress, Testing, Close).
- **Rich Text Editor**: HTML WYSIWYG editor containing toolbar controls for format injection, links, and image handling.
- **Color Picker**: Features inline color palettes and custom color preview panels.

### 🇮🇳 Indian Localization
- Native Indian Rupees formatting (`₹`) for pricing and stats.
- Customized Indian regional datasets (Mumbai, Delhi, Bangalore, Chennai, Kolkata) mapped across grids and transactions.
- Culture configurations registered via `@syncfusion/ej2-base` (`setCulture('en-IN')` and `setCurrencyCode('INR')`).

---

## 🛠️ Technology Stack

| Layer | Stack | Description |
|---|---|---|
| **Core** | React v17, ES6+ | Component-driven UI framework |
| **Styling** | Tailwind CSS v3, CSS3 | Utility-first responsive styling |
| **Widgets** | Syncfusion EJ2 React Suite | Grids, Calendars, Kanban boards, and Rich Editors |
| **Routing** | React Router v6 | Dynamic routing and nested layout states |
| **Icons** | React Icons (Bs, Fi, Ri, Md, Ai) | Modern, lightweight vector icon packs |

---

## 🚦 Getting Started

Follow these steps to run the Shoppy dashboard in your local environment.

### 1. Clone the Repository
```bash
git clone https://github.com/saurabhxcod/Shoppy.git
cd Shoppy
```

### 2. Install Dependencies
Ensure you have **Node.js** (v14+ recommended) installed.
```bash
npm install
```

### 3. Start the Development Server
Run the local compiler. The app will automatically open at [http://localhost:3000](http://localhost:3000).
```bash
npm start
```

### 4. Build for Production
Bundle the application into static files for production deployment.
```bash
npm run build
```

---

## 📂 Directory Map
```
src/
├── components/          # Reusable UI elements (Navbar, Sidebar, ThemeSettings)
│   └── Charts/          # Base Syncfusion charts (Line, Pie, Stacked, SparkLine)
├── contexts/            # Global context state provider (ContextProvider.js)
├── data/                # Mock datasets, imagery, and static assets (dummy.js)
├── pages/               # Routing endpoints (Ecommerce, Orders, Employees, Apps)
│   └── Charts/          # Detail pages for analytics graphs (Bar, Area, Financial)
├── App.js               # Root router and layout structure
└── index.js             # Entry point (registers culture settings)
```

---

## 🤝 Contributing
Contributions, suggestions, and feature requests are welcome! Feel free to open issues or submit pull requests to help improve the dashboard design system.
