<div align="center">

# 🛡️ Network Intelligence Portal
### Attijari Bank · Supervision & Decision Platform

[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![SQL Server](https://img.shields.io/badge/SQL_Server-MSSQL-CC2927?logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/sql-server)
[![License](https://img.shields.io/badge/License-Internal-red)](.)

> A real-time, role-based network supervision web application for monitoring the Attijari Bank enterprise infrastructure — devices, interfaces, VPN tunnels, OSPF neighbors, and network events — powered by a live SQL Server data warehouse.

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Features](#-features)
- [Pages & Modules](#-pages--modules)
- [REST API Endpoints](#-rest-api-endpoints)
- [Database Schema](#-database-schema)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Run with Docker (Recommended)](#run-with-docker-recommended)
  - [Run Locally (Development)](#run-locally-development)
- [Configuration](#-configuration)
- [Docker Reference](#-docker-reference)

---

## 🌐 Overview

The **Network Intelligence Portal** is a single-page application (SPA) built for Attijari Bank's IT supervision team. It provides:

- **Real-time KPI dashboards** fed directly from the `SUPERVISION_RESEAU` data warehouse
- **Role-based access control** (Network Manager, Security Analyst, Executive)
- **Live device & interface monitoring** with sortable, filterable data tables
- **VPN tunnel visibility** with latency and packet loss tracking
- **Event timeline** with severity-coded incident history
- **Global Radar** — a cyber & banking tech intelligence news feed
- **Decision Center** — predictive analytics and recommendation engine
- **Analytics Lab** — advanced chart exploration

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Docker Compose                       │
│                                                          │
│   ┌──────────────────┐      ┌────────────────────────┐  │
│   │   supervision_   │      │   supervision_         │  │
│   │   frontend       │─────▶│   backend              │  │
│   │                  │      │                        │  │
│   │  Nginx + Vite    │      │  Node.js + Express     │  │
│   │  Built SPA       │      │  REST API              │  │
│   │  Port: 3333      │      │  Port: 5000            │  │
│   └──────────────────┘      └────────────┬───────────┘  │
│                                          │               │
└──────────────────────────────────────────┼───────────────┘
                                           │ host.docker.internal
                                           ▼
                               ┌─────────────────────┐
                               │   Microsoft SQL      │
                               │   Server (Host)      │
                               │   SUPERVISION_RESEAU │
                               │   Port: 1433         │
                               └─────────────────────┘
```

- **Frontend** — Vite-built static SPA served by Nginx on port `3333`
- **Backend** — Express.js REST API on port `5000`, connecting to SQL Server via `mssql`
- **Database** — `SUPERVISION_RESEAU` data warehouse running on the Windows host machine
- **Routing** — Hash-based SPA router with authentication guards

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Login system with role-based profiles (mock users) |
| 📊 **Live KPI Cards** | CPU, RAM, packet loss, sessions — pulled from DB in real-time |
| 📈 **Charts** | Area charts (throughput), doughnut charts (device mix), bar charts, sparklines |
| 🖥️ **Device Monitor** | Full device list with latest metric snapshot per device |
| 🔌 **Interface Table** | Per-interface RX/TX bytes, errors, discards, speed, MTU, oper/admin status |
| 🔒 **VPN Tunnels** | IPsec tunnel list with latency, packet loss, encryption details |
| ⚡ **Event Timeline** | Top 50 latest events, severity-coded (critical / high / warning / info) |
| 🌐 **Global Radar** | Curated cyber & banking tech news (MENA & World focus) |
| 🔍 **Search Overlay** | Global keyboard-triggered search across all pages |
| 🔔 **Notifications** | In-app notification panel |
| 🎨 **Theme Toggle** | Dark / light mode support |
| 📱 **Responsive** | Adapts from desktop to tablet |
| 🤌 **Hand Gestures** | Experimental gesture-based navigation (MediaPipe) |

---

## 📄 Pages & Modules

### `#/login` — Login
Animated particle-canvas login screen. Validates against mock user profiles with role assignment.

### `#/cockpit` — Executive Cockpit ⭐
Main hub dashboard:
- **8 KPI cards** — Total Devices, Interfaces, VPN Tunnels, OSPF Neighbors, Avg CPU, Avg RAM, Active Sessions, Packet Loss
- **Throughput area chart** — time-series network traffic visualization
- **Device distribution doughnut chart**
- **Latest alerts** — top 10 critical/high/warning events
- **Quick actions** panel
- **Global Radar** news feed section

### `#/command` — Command Center
Operational monitoring page:
- **6 summary metric cards** — devices, interfaces up, VPN, routes, critical/warning events
- **Interface data table** — sortable, with status badges, speed and traffic columns
- **VPN tunnel table** — phase names, gateways, VDOM, encryption, latency, packet loss
- **Event timeline** — chronological incident list with severity dots

### `#/decision` — Decision Center
Predictive intelligence and recommendation engine for network decisions.

### `#/analytics` — Analytics Lab
Advanced chart workspace for custom metric exploration.

### `#/network` — Live Network
Real-time live network topology view.

### `#/profile` — Profile
User profile management.

### `#/settings` — Settings
Application configuration, DB connection test (`GET /api/test-db`), and theme preferences.

---

## 🔌 REST API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/kpis` | 8 KPI cards for Executive Cockpit (devices, interfaces, VPN, CPU, RAM, sessions, packet loss) |
| `GET` | `/api/alerts` | Top 10 latest critical/high/warning anomaly events |
| `GET` | `/api/telemetry` | Throughput time-series data (RX+TX bytes per device per hour) |
| `GET` | `/api/devices` | All devices with their latest monitoring snapshot |
| `GET` | `/api/summary` | 6 aggregate metric cards for Command Center header |
| `GET` | `/api/interfaces` | Full interface telemetry — traffic, errors, discards, speed, MTU |
| `GET` | `/api/vpn` | IPsec VPN tunnel list with latency and packet loss |
| `GET` | `/api/events` | Top 50 latest network events with severity and timestamp |
| `GET` | `/api/test-db` | Database connectivity health check |
| `GET` | `/health` | API server health check |

All endpoints return:
```json
{ "success": true, "data": [ ... ] }
```
or on error:
```json
{ "success": false, "error": "error message" }
```

---

## 🗄️ Database Schema

The backend queries the `SUPERVISION_RESEAU` SQL Server data warehouse with the following star schema:

```
FACT_NETWORK_MONITORING (central fact table)
    ├── DIM_DEVICE       — network devices (name, IP, location)
    ├── DIM_INTERFACE    — network interfaces (index, name, device_key)
    ├── DIM_VPN          — IPsec VPN tunnels (phase1/2 names, gateways, VDOM)
    ├── DIM_NEIGHBOR     — OSPF/BGP routing neighbors
    ├── DIM_ROUTE        — routing table entries
    ├── DIM_EVENT        — event types and severity levels
    ├── DIM_STATUS       — status labels and categories
    ├── DIM_DATE         — date dimension
    └── DIM_TIME         — time dimension (hour granularity)
```

Fact table key metrics: `cpu_percent`, `memory_percent`, `packet_loss_percent`, `active_sessions`, `rx_bytes`, `tx_bytes`, `rx_errors`, `tx_errors`, `response_time_ms`, `oper_status_code`, `admin_status_code`

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Role |
|---|---|---|
| **Vite** | 5.x | Build tool & dev server |
| **Vanilla JS (ESM)** | ES2022 | Application logic |
| **Chart.js** | 4.x | Data visualization |
| **CSS Custom Properties** | — | Design system / theming |
| **MediaPipe Hands** | — | Experimental gesture control |
| **Nginx** | Alpine | Production static file server |

### Backend
| Technology | Version | Role |
|---|---|---|
| **Node.js** | 20 LTS | Runtime |
| **Express** | 4.x | HTTP server / routing |
| **mssql** | 11.x | SQL Server client |
| **dotenv** | 16.x | Environment configuration |
| **cors** | 2.x | Cross-origin resource sharing |

### Infrastructure
| Technology | Role |
|---|---|
| **Docker** | Container engine |
| **Docker Compose** | Multi-container orchestration |
| **Microsoft SQL Server** | Data warehouse (host machine) |

---

## 📁 Project Structure

```
WEB/
├── 📄 Dockerfile                  # Frontend: Vite build + Nginx serve
├── 📄 docker-compose.yml          # Orchestrates frontend + backend
├── 📄 nginx.conf                  # Nginx config (port 3333, /api proxy)
├── 📄 .dockerignore               # Excludes node_modules, dist
├── 📄 vite.config.js              # Vite configuration (port 3333)
├── 📄 package.json                # Frontend dependencies
├── 📄 index.html                  # SPA entry point
│
├── public/                        # Static assets (served at root /)
│   ├── favicon.svg
│   ├── logo.png
│   └── assets/                   # Images for news cards, etc.
│       ├── APT10_targeting_methodology.png
│       ├── images.png / images.jpg
│       ├── next-generation-firewall-market.webp
│       └── xenonstack-multicloud-strategy.webp
│
├── src/
│   ├── main.js                    # App entry — registers routes, inits router
│   ├── router.js                  # Hash-based SPA router with auth guard
│   ├── state.js                   # Global app state (auth, user, theme)
│   ├── theme.js                   # Dark/light mode toggle
│   ├── hand-control.js            # MediaPipe gesture navigation
│   │
│   ├── pages/
│   │   ├── Login.js               # #/login — animated login page
│   │   ├── ExecutiveCockpit.js    # #/cockpit — main KPI dashboard
│   │   ├── CommandCenter.js       # #/command — interfaces, VPN, events
│   │   ├── DecisionCenter.js      # #/decision — predictive analytics
│   │   ├── AnalyticsLab.js        # #/analytics — chart workspace
│   │   ├── LiveNetwork.js         # #/network — topology view
│   │   ├── Profile.js             # #/profile — user profile
│   │   └── Settings.js            # #/settings — app configuration
│   │
│   ├── components/
│   │   ├── Layout.js              # Main app shell (sidebar + topbar)
│   │   ├── Sidebar.js             # Navigation sidebar
│   │   ├── Topbar.js              # Top navigation bar
│   │   ├── KPICard.js             # KPI metric card component
│   │   ├── AlertCard.js           # Alert notification card
│   │   ├── NewsCard.js            # News article card
│   │   ├── DataTable.js           # Sortable/filterable data table
│   │   ├── Modal.js               # Dialog modal component
│   │   ├── SlidePanel.js          # Slide-in detail panel
│   │   ├── SearchOverlay.js       # Global search overlay
│   │   ├── NotificationPanel.js   # Notification drawer
│   │   ├── QuickActions.js        # Quick action buttons panel
│   │   ├── StatusBadge.js         # Status indicator badge
│   │   └── Timeline.js            # Event timeline component
│   │
│   ├── charts/
│   │   ├── areaChart.js           # Chart.js area/line chart
│   │   ├── barChart.js            # Chart.js bar chart
│   │   ├── doughnutChart.js       # Chart.js doughnut chart
│   │   └── sparkline.js           # Mini inline sparkline chart
│   │
│   ├── data/
│   │   ├── mockUsers.js           # Auth mock user profiles
│   │   ├── mockAlerts.js          # Fallback alert data
│   │   └── mockNews.js            # Global Radar news articles
│   │
│   └── utils/
│       ├── formatters.js          # Date, number, byte formatters
│       ├── icons.js               # SVG icon library
│       └── roleConfig.js          # Role-based UI configuration
│
└── api/
    ├── 📄 Dockerfile              # Backend: Node.js 20 Alpine
    ├── 📄 .dockerignore           # Excludes node_modules
    ├── 📄 package.json            # Backend dependencies
    ├── 📄 .env                    # Environment variables (see Configuration)
    └── server.js                  # Express REST API server
```

---

## 🚀 Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- Microsoft SQL Server with the `SUPERVISION_RESEAU` database accessible on port `1433`
- SQL Server TCP/IP enabled (SQL Server Configuration Manager)
- Windows Firewall allows inbound connections on port `1433`

### Run with Docker (Recommended)

> ✅ No Node.js installation required on your machine.

**1. Clone / navigate to the project:**
```bash
cd WEB/
```

**2. Configure your database credentials** in `docker-compose.yml`:
```yaml
environment:
  DB_SERVER: host.docker.internal   # SQL Server on your Windows machine
  DB_PORT: 1433
  DB_DATABASE: SUPERVISION_RESEAU
  DB_WINDOWS_AUTH: "false"
  DB_USER: your_user
  DB_PASSWORD: your_password
```

**3. Start all containers (build + run in background):**
```bash
docker compose up --build -d
```

**4. Open the app:**
```
http://localhost:3333
```

**5. Stop containers:**
```bash
docker compose down
```

---

### Run Locally (Development)

Requires **Node.js 20+** installed.

**Terminal 1 — Backend API:**
```bash
cd api/
npm install
node server.js
# API running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
# from WEB/ root
npm install
npm run dev
# App running on http://localhost:3333
```

---

## ⚙️ Configuration

Environment variables for the backend (`api/.env` or `docker-compose.yml`):

| Variable | Default | Description |
|---|---|---|
| `API_PORT` | `5000` | Port the Express server listens on |
| `DB_SERVER` | `localhost` | SQL Server hostname or IP |
| `DB_PORT` | `1433` | SQL Server TCP port |
| `DB_DATABASE` | `SUPERVISION_RESEAU` | Target database name |
| `DB_WINDOWS_AUTH` | `false` | `true` = Windows/Trusted auth, `false` = SQL login |
| `DB_USER` | — | SQL Server login username |
| `DB_PASSWORD` | — | SQL Server login password |

> **Docker Note:** When the backend runs inside Docker, `DB_SERVER` must be `host.docker.internal` to reach SQL Server on the Windows host machine.

---

## 🐳 Docker Reference

| Command | Description |
|---|---|
| `docker compose up --build -d` | Build images and start containers in background |
| `docker compose up -d` | Start containers (no rebuild) |
| `docker compose down` | Stop and remove containers |
| `docker compose logs -f` | Stream live logs from all containers |
| `docker compose logs backend` | Logs from backend only |
| `docker compose logs frontend` | Logs from Nginx frontend only |
| `docker compose restart backend` | Restart backend container |
| `docker compose ps` | Show container status |

### Container Details

| Container | Image | Port | Description |
|---|---|---|---|
| `supervision_frontend` | Nginx Alpine | `3333:3333` | Serves built Vite SPA + proxies `/api/*` to backend |
| `supervision_backend` | Node.js 20 Alpine | `5000:5000` | Express REST API connected to SQL Server |

---

<div align="center">

Built during internship at **Attijari Bank Tunisia** · 2026

</div>
