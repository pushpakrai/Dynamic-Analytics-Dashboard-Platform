
# Dashboard Widgets App

🚀 **Live Demo:** [Dashboard Widgets App](https://remarkable-mousse-96017d.netlify.app/)

A dynamic dashboard application built with **React**, **Tailwind CSS**, **Redux**, and **Redux-Saga**.  
You can manage categories and widgets, add/remove them, and search widgets easily.

---

## 🚀 Features

- Add/remove **categories** dynamically
- Add/remove **widgets** in each category
- **Search** widgets by title or text
- State management with **Redux Toolkit + Redux-Saga**
- **LocalStorage persistence** (dashboard state saved automatically)
- Styled with **Tailwind CSS**

---

## 🛠️ Tech Stack

- **React 18** (frontend library)
- **Redux Toolkit** (state management)
- **Redux-Saga** (async side effects)
- **Tailwind CSS** (styling)
- **Vite** (bundler / dev server)
- **uuid** (unique IDs for categories & widgets)

---

## 📂 Project Structure

```
src/
  components/       # React components (Dashboard, Category, Widget, etc.)
  store/            # Redux store, reducers, actions, sagas, selectors
  data/             # Default dashboard JSON
  App.jsx           # Root app component
  main.jsx          # Entry point
  index.css         # Tailwind styles
```

---

## ⚡ Getting Started

### 1. Clone repo & install dependencies

```bash
git clone https://github.com/akashpawar43/Dynamic-Dashboard.git
cd dashboard-widgets
npm install
```

### 2. Start development server

```bash
npm run dev
```

Visit: [http://localhost:5173](http://localhost:5173)

### 3. Build for production

```bash
npm run build
npm run preview
```

---

## 🔍 Search Flow Explained

1. Type in the search bar → Redux action `setSearch` updates state.  
2. Selector `selectFilteredCategories` filters widgets by checking if `(title + text)` includes search text.  
3. Dashboard component re-renders automatically with filtered widgets.

---
# Dynamic-Analytics-Dashboard-Platform
