# Remil U. Hamza — Portfolio
### Angular 17 + Node.js/Express + Socket.io

A full-stack portfolio website with **real-time project updates**, admin panel, and dynamic content management.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 17 (Standalone Components, Signals-ready) |
| Backend | Node.js + Express |
| Real-time | Socket.io (WebSockets) |
| Styling | Component-scoped CSS + Google Fonts |
| File Upload | Multer |
| Storage | In-memory (swap for MongoDB/PostgreSQL) |

---

## Project Structure

```
portfolio/
├── backend/
│   ├── server.js          ← Express + Socket.io server
│   ├── uploads/           ← Uploaded project images
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── navbar/        ← Sticky navbar + live indicator
│   │   │   │   ├── hero/          ← Landing hero with stats
│   │   │   │   ├── about/         ← About + skills section
│   │   │   │   ├── projects/      ← Real-time project grid
│   │   │   │   ├── project-detail/← Single project page
│   │   │   │   ├── contact/       ← Contact form
│   │   │   │   ├── admin/         ← Admin panel (add/edit/delete)
│   │   │   │   └── footer/
│   │   │   ├── models/
│   │   │   │   └── project.model.ts
│   │   │   ├── services/
│   │   │   │   ├── api.service.ts     ← HTTP REST calls
│   │   │   │   └── socket.service.ts  ← Real-time Socket.io
│   │   │   ├── app.routes.ts
│   │   │   ├── app.config.ts
│   │   │   └── app.component.ts
│   │   ├── environments/
│   │   ├── styles.css
│   │   ├── index.html
│   │   └── main.ts
│   ├── angular.json
│   ├── tsconfig.json
│   └── package.json
│
├── package.json           ← Root scripts (run both servers)
└── README.md
```

---

## Quick Start

### 1. Install Dependencies

```bash
# From the root portfolio/ folder:
npm install        # installs concurrently

# Install backend deps
cd backend && npm install && cd ..

# Install frontend deps
cd frontend && npm install && cd ..
```

Or use the convenience script:
```bash
npm run install:all
```

### 2. Run Development Servers

**Option A — Run both together (recommended):**
```bash
npm run dev
```
This starts both servers concurrently:
- Backend: `http://localhost:3000`
- Frontend: `http://localhost:4200`

**Option B — Run separately:**
```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm start
```

### 3. Open in browser

```
http://localhost:4200          ← Portfolio landing page
http://localhost:4200/admin    ← Admin panel
```

---

## API Reference

### Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | Get all projects |
| `GET` | `/api/projects?category=branding` | Filter by category |
| `GET` | `/api/projects/:id` | Get single project |
| `POST` | `/api/projects` | Create new project (multipart/form-data) |
| `PUT` | `/api/projects/:id` | Update project |
| `DELETE` | `/api/projects/:id` | Delete project |

### Other

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/stats` | Get portfolio stats |
| `POST` | `/api/contact` | Submit contact form |

### POST /api/projects — Fields

```
title          string (required)
category       branding | social | motion | package | video (required)
description    string
tags           JSON string array, e.g. '["Logo","Print"]'
color          hex string, e.g. "#b81c1c"
accentColor    hex string, e.g. "#f2c240"
client         string
year           string
featured       "true" | "false"
image          file (optional, max 10MB)
```

---

## Real-time Events (Socket.io)

### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `projects` | `Project[]` | Full project list on connect |
| `stats` | `Stats` | Portfolio stats |
| `project:added` | `Project` | Fired when a new project is added |
| `project:updated` | `Project` | Fired when a project is edited |
| `project:deleted` | `{ id }` | Fired when a project is deleted |
| `contact:received` | contact object | Fired when contact form submitted |

---

## Features

### Landing Page
- **Hero section** with animated gradient glows, live visitor count
- **About section** with skills grid and tool badges
- **Projects section** with category filter, real-time updates, toast notifications
- **Contact section** with working form (submits to backend)

### Real-time Updates
- Green **"Live" indicator** in navbar shows socket connection status
- When a project is added via Admin → it appears instantly on the landing page
- **Toast notification** slides in with the new project name
- **Gold border pulse** highlights the new card
- Counter badge shows "+N new" on the filter bar

### Admin Panel (`/admin`)
- **Stats dashboard** showing total projects per category
- **Add Project form** with image upload, color pickers, tags, featured flag
- **Edit** any existing project inline
- **Delete** with confirmation dialog
- **Real-time notification bar** shows live events from other sessions
- **Row highlight** pulses gold when a project is added/updated

### Project Detail Page
- Gradient hero banner using project's own color palette
- Full description, tags, client/year metadata
- Back navigation

---

## Connecting a Real Database

The backend currently uses in-memory arrays. To add MongoDB:

```bash
cd backend && npm install mongoose
```

Then replace the `projects` array in `server.js` with Mongoose models:

```js
// server.js — add at top
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/portfolio');

const ProjectSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  tags: [String],
  color: String,
  accentColor: String,
  client: String,
  year: String,
  featured: Boolean,
  image: String
}, { timestamps: true });

const Project = mongoose.model('Project', ProjectSchema);
```

---

## Deployment

### Backend (Node.js) — Render / Railway / VPS

```bash
# Set environment variable
PORT=3000

# Start command
node server.js
```

### Frontend (Angular) — Vercel / Netlify / Nginx

```bash
cd frontend
ng build --configuration production
# Deploy dist/portfolio-frontend/browser/
```

Update `src/environments/environment.prod.ts` with your live backend URL:

```ts
export const environment = {
  production: true,
  apiUrl: 'https://your-backend.railway.app/api',
  socketUrl: 'https://your-backend.railway.app'
};
```

---

## Customisation

### Change profile info
Edit `navbar.component.ts` and `about.component.ts`.

### Add new categories
Update `CATEGORIES` in `frontend/src/app/models/project.model.ts` and the backend validation in `server.js`.

### Change fonts
Update the Google Fonts import in `src/styles.css`.

### Change accent color
Update `--accent` CSS variable in `src/styles.css` and across component styles.

---

## Author

**Remil U. Hamza**  
Graphic Designer · Motion Graphics Designer · Video Editor  
Kerala, India
