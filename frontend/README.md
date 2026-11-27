# Frontend Application

This directory contains the user interface, route pages, design components, client-side state, and frontend services for the Academic Peer-Help Platform.

---

## 1. Directory Structure

```text
frontend/
├── public/                 # Static media and assets served at root
│   ├── images/             # Platform illustrations, avatars, banners
│   ├── icons/              # SVG icons, favicon, UI symbols
│   └── assets/             # Brand logos, documents, font files
│
├── src/
│   ├── app/                # Route definitions & page views
│   │   ├── dashboard/          # Student main hub (summary, quick actions)
│   │   ├── find-helpers/       # Browse and search peer helpers by subject
│   │   ├── ask-doubt/          # Question submission wizard
│   │   ├── doubt-board/        # Open discussion and question feed
│   │   ├── my-doubts/          # Tracked doubts posted by current user
│   │   ├── sessions/           # Live and upcoming 1-on-1 tutoring sessions
│   │   ├── helper-dashboard/   # Helper view (incoming requests, stats)
│   │   └── settings/           # User profile, notifications, preferences
│   │
│   ├── components/         # Reusable presentation components
│   │   ├── common/             # Base UI elements (Button, Card, Modal, Input)
│   │   ├── layout/             # Structure components (Navbar, Sidebar, Footer)
│   │   ├── dashboard/          # Metric cards, quick links, recent widgets
│   │   ├── helpers/            # Helper profile cards, filter bars, rating stars
│   │   ├── doubts/             # Doubt list item, response cards, tag pills
│   │   ├── sessions/           # Booking calendar, call controls, timer
│   │   └── forms/              # Form wrappers, file uploaders, rich editors
│   │
│   ├── hooks/              # Custom React hooks (useAuth, useDebounce, etc.)
│   ├── services/           # HTTP clients and API service functions
│   ├── context/            # React Context providers (AuthContext, ThemeContext)
│   ├── store/              # Global client state stores (Zustand)
│   ├── utils/              # Client-side helpers, formatters, and validators
│   ├── types/              # Frontend-only interfaces and view models
│   ├── constants/          # UI constants, route paths, navigation menus
│   └── styles/             # Global stylesheets, CSS tokens, Tailwind theme
│
├── tests/                  # Unit and component integration tests
├── .env.example            # Environment variables template
├── package.json            # Frontend package manifest
└── README.md               # Frontend documentation
```

---

## 2. Architectural Guidelines

1. **Isolation & Security:** Never store database connection strings, server secrets, or private API keys in frontend code.
2. **Component Modularity:** Reusable components live under `components/common` or their respective feature folders (`components/doubts/`, `components/helpers/`).
3. **Data Fetching:** Isolate HTTP requests inside `src/services/` rather than invoking raw `fetch` or `axios` directly inside visual components.
4. **Shared Logic:** Import common types, status enums, and Zod validation schemas from `../../shared/` to maintain parity with the backend.
