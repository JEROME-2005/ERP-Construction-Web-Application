✅ README for React + Vite Frontend
📌 Overview

This is the React + Vite frontend for the ConstructAI ERP System, providing an interactive dashboard for managing projects, resources, procurement, billing, and analytics.

The UI is component-based and communicates with the backend through API services.

🧱 Tech Stack

React

Vite

Zustand (state management)

React Router

Axios

CSS Modules / Tailwind (if used)

⚡ Getting Started
✔️ Install dependencies
npm install

▶️ Start development server
npm run dev


Frontend runs at:

http://localhost:5173

📂 Project Structure
src/
├── assets/            # Logos, images, styles
├── components/
│    ├── analytics/    # KPI cards, graphs
│    ├── cards/        # UI cards
│    ├── layout/       # Header, Sidebar, Layout wrapper
│    └── projects/     # Project forms & list views
├── pages/             # Dashboard pages (Analytics, RFI, Procurement, etc.)
├── services/          # axios API wrappers
├── store/             # Zustand global state
├── utils/             # Helpers
├── App.jsx
├── main.jsx
└── index.css

🔗 Connecting to the Backend

API base URL is found in:

src/services/api.js

export const API = axios.create({
baseURL: "http://localhost:8080/api",
});


Change the URL if your backend runs on another port.

🖥️ Available Pages
Page	Description
Dashboard	High-level overview
Analytics	Charts & KPI metrics
Projects	CRUD + details
RFI	Request for Information
Resources	Materials, workforce
Billing	Payments & invoices
Procurement	Supplier management
🧩 State Management (Zustand)

Zustand store location:

src/store/useStore.js

State includes:

Project list

KPI analytics

Sidebar toggles

UI states

🧪 Build for Production
npm run build


Output is generated in:

/dist

🚀 Deploying

You can deploy via:

Vercel

Netlify

AWS Amplify

Static Nginx hosting

📘 License

This project is for ConstructAI ERP frontend use only.