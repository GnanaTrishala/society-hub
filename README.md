# SocietyHub Lite

<div align="center">

![SocietyHub Lite Hero](https://img.shields.io/badge/SocietyHub-Lite-blue?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

**A modern, production-ready community management SaaS platform for modern living.**

[Overview](#project-overview) • [Features](#features) • [Tech Stack](#tech-stack) • [Architecture](#system-architecture) • [Setup](#local-setup)

</div>

---

## 🏗️ Project Overview

**SocietyHub Lite** is a comprehensive, full-stack SaaS platform designed to streamline apartment complex and community management. It replaces fragmented communication with a centralized, role-based operational dashboard system.

The platform addresses the critical gap between residents, management, and maintenance staff, providing a transparent and efficient workflow for handling service requests, tracking community analytics, and managing administrative operations.

### Core Value Proposition
- **For Residents:** Hassle-free complaint lodging and real-time status tracking.
- **For Admins:** Data-driven insights into community health and staff performance.
- **For Maintenance:** Structured task management and priority-based workflows.
- **For Security:** Centralized monitoring and resident verification (Roadmap).

---

## ✨ Features

### 🔐 Secure Foundation
- **Enterprise-Grade Auth:** Robust JWT-based authentication flow with secure token management.
- **RBAC (Role-Based Access Control):** Dedicated dashboards and permission sets for Residents, Admins, Maintenance Staff, and Security.

### 📊 Intelligent Dashboards
- **Admin Analytics:** Visualized KPIs using Recharts, showing complaint trends, resolution rates, and staff efficiency.
- **Resident Portal:** Simplified interface for managing personal requests and viewing community updates.
- **Maintenance Hub:** Focused view on assigned tasks, urgency levels, and workflow transitions.

### 🛠️ Maintenance Workflow
- **Complaint Lifecycle:** Complete end-to-end tracking from `Submitted` → `Assigned` → `In Progress` → `Resolved`.
- **Urgency Prioritization:** Visual indicators for high-priority issues requiring immediate attention.
- **Staff Assignment:** Seamless delegation of tasks to specialized maintenance personnel.

### 📱 Modern UX/UI
- **Framer Motion Animations:** Smooth page transitions and interactive UI elements for a premium feel.
- **Responsive Design:** Fully optimized for desktop, tablet, and mobile views using Material UI.
- **Dynamic Themes:** Context-aware styling that adapts to the user's role and data state.

---

## 🛠️ Tech Stack

### Frontend
| Category | Technology |
| :--- | :--- |
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite |
| **State Management** | TanStack Query (React Query) |
| **UI Library** | Material UI (MUI) |
| **Animations** | Framer Motion |
| **Charts** | Recharts |

### Backend
| Category | Technology |
| :--- | :--- |
| **Framework** | FastAPI (Python) |
| **Database** | PostgreSQL |
| **ORM** | SQLAlchemy |
| **Validation** | Pydantic v2 |
| **Authentication** | JWT (Jose) |

---

## 📐 System Architecture

### High-Level Architecture
```mermaid
graph TD
    User([User / Resident / Admin]) <--> Frontend[React SPA / Vite]
    Frontend <--> API_Gateway[FastAPI Backend /api/v1]
    API_Gateway <--> Auth[JWT Auth Service]
    API_Gateway <--> DB[(PostgreSQL)]
    API_Gateway <--> Analytics[Analytics Engine]
```

### Authentication Flow
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant DB

    User->>Frontend: Enter Credentials
    Frontend->>Backend: POST /api/v1/auth/login
    Backend->>DB: Validate User
    DB-->>Backend: User Data & Hash
    Backend-->>Frontend: JWT Access Token
    Frontend->>Frontend: Secure Local Storage
    Frontend->>Backend: GET /dashboard (with Bearer Token)
    Backend-->>Frontend: Role-based JSON Data
```

### Maintenance Workflow
```mermaid
stateDiagram-v2
    [*] --> Submitted: Resident lodges complaint
    Submitted --> Assigned: Admin delegates to Staff
    Assigned --> InProgress: Staff updates status
    InProgress --> Resolved: Work completed
    Resolved --> [*]
```

### Data Analytics Pipeline
```mermaid
graph LR
    DB[(Database)] --> Query[SQLAlchemy Aggregates]
    Query --> Service[Dashboard Service]
    Service --> JSON[Aggregated Analytics JSON]
    JSON --> Recharts[Frontend Data Viz]
```

---

## 📁 Project Structure

```text
society-hub/
├── backend/                # FastAPI Application
│   ├── app/
│   │   ├── api/            # API Router Aggregation
│   │   ├── auth/           # JWT & Identity Logic
│   │   ├── dashboard/      # Analytics & Aggregation
│   │   ├── maintenance/    # Request Lifecycle Logic
│   │   ├── models/         # SQLAlchemy Schemas
│   │   └── main.py         # App Entry Point
│   └── requirements.txt
├── frontend/               # React Application
│   ├── src/
│   │   ├── api/            # Axios Client & Services
│   │   ├── components/     # Atomic UI Components
│   │   ├── context/        # Auth & Global State
│   │   ├── layouts/        # Shared Page Wrappers
│   │   ├── pages/          # Role-based Views
│   │   └── theme/          # MUI Configuration
│   └── package.json
└── docker-compose.yml      # Container Orchestration
```

---

## 🎨 UI/UX Highlights

- **SaaS Aesthetic:** Clean, white-space heavy design inspired by modern dashboard systems.
- **Interactive Feedback:** Real-time validation, loading skeletons, and toast notifications.
- **Motion Orchestration:** Staggered list animations and smooth modal transitions.
- **Accessibility:** ARIA-compliant components and high-contrast color palettes.

---

## 📸 Screenshots

<!-- 
Note: Replace these placeholders with actual screenshots after hosting or running locally.
-->

### Login & Authentication
<!-- ![Login Page](path/to/login-screenshot.png) -->
*A secure, minimalist entry point with multi-role support.*

### Admin Strategic Dashboard
<!-- ![Admin Dashboard](path/to/admin-dashboard.png) -->
*High-level community KPIs and operational oversight.*

### Analytics & Insights
<!-- ![Analytics Section](path/to/analytics-screenshot.png) -->
*Visualized trend analysis and resolution performance.*

### Resident Experience
<!-- ![Resident Dashboard](path/to/resident-dashboard.png) -->
*Streamlined request management for community members.*

### Maintenance Operations
<!-- ![Maintenance Dashboard](path/to/maintenance-dashboard.png) -->
*Focused task tracking for on-ground staff.*

---

## 🚀 Local Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL Instance

### Backend Setup
1. Navigate to `backend/`
2. Create a virtual environment: `python -m venv venv`
3. Install dependencies: `pip install -r requirements.txt`
4. Configure `.env`:
   ```env
   DATABASE_URL=postgresql://user:pass@localhost:5432/societyhub
   JWT_SECRET_KEY=your-super-secret-key
   BACKEND_CORS_ORIGINS=http://localhost:5173
   ```
5. Initialize DB: `python scripts/init_db.py`
6. Run: `uvicorn app.main:app --reload`

### Frontend Setup
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Configure `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   ```
4. Run: `npm run dev`

---

## 🌐 Deployment

| Layer | Recommended Provider |
| :--- | :--- |
| **Frontend** | [Vercel](https://vercel.com) |
| **Backend** | [Render](https://render.com) |
| **Database** | [Neon.tech](https://neon.tech) |

---

## 🔮 Future Roadmap

- [ ] **Real-time Notifications:** WebSocket integration for instant status updates.
- [ ] **Visitor Management:** QR-code based entry system for guests.
- [ ] **Digital Notice Board:** Global announcements with read-receipts.
- [ ] **AI Prioritization:** Auto-sorting complaints based on sentiment and severity.
- [ ] **Financial Module:** Integrated maintenance fee payments and receipts.

---

<div align="center">
Developed with ❤️ for Modern Communities.
</div>
