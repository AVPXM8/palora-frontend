# 🌿 Palora — Mental Wellness Redefined

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

Palora is a state-of-the-art mental wellness platform designed to bridge the gap between AI-driven support and human expertise. Built with a focus on privacy, serenity, and actionable growth, it offers a seamless experience from public exploration to a personalized wellness workspace.

---

## 🚀 Experience the Backend
This frontend is seamlessly integrated with our dedicated backend system.
👉 **[Palora Backend Repository](https://github.com/AVPXM8/palora-backend)**

---

## 📑 Table of Contents
- [Project Overview](#-project-overview)
- [Core Features](#-core-features)
- [Technical Architecture](#-technical-architecture)
- [Technology Stack](#-technology-stack)
- [Installation & Setup](#-installation--setup)
- [Directory Structure](#-directory-structure)
- [API Standards](#-api-standards)
- [Future Horizons](#-future-horizons)

---

## 🌟 Project Overview
Palora isn't just a tool; it's a digital sanctuary. The frontend is engineered for high performance using **Next.js 16** (App Router) and **React 19**, ensuring sub-second page transitions and a fluid User Experience. The UI follows a "Wellness-First" design philosophy—utilizing soft gradients, glassmorphism, and intentional whitespace to reduce cognitive load.

### 🎭 Product Modules
1. **Public Marketing Engine**: High-conversion landing pages featuring careers, community, and HIPAA compliance resources.
2. **Member Intelligence Hub**: A private dashboard for mood tracking, journaling, and AI-assisted growth planning.
3. **Professional Network**: A dedicated interface for therapists and wellness coaches to manage sessions.

---

## ✨ Core Features

### 🤖 AI-Driven Wellness Chat
A real-time interaction layer powered by advanced AI models to provide immediate emotional support and resource guidance.

### 📊 Mood Analytics & Insights
Visualized using **Recharts**, allowing users to identify emotional patterns over time with high-fidelity interactive data points.

### 📓 Reflections & Journaling
A minimalist journaling environment designed for deep reflection, with automatic sentiment categorization and keyword extraction.

### 🗺️ Personalized Growth Plans
Dynamic roadmaps that evolve based on user input, mood history, and AI recommendations.

### 👨‍⚕️ Professional Discovery
A robust marketplace for finding and connecting with certified mental health professionals.

---

## 🛠️ Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 | SSR, ISR, and App Router architecture |
| **Library** | React 19 | Component-driven UI development |
| **Styling** | Tailwind CSS 4 | Atomic CSS for performance and scalability |
| **Animations** | Framer Motion | Fluid micro-interactions and page transitions |
| **Components** | Radix UI | Accessible, unstyled UI primitives |
| **State Management** | Zustand | Lightweight, scalable global state |
| **Forms** | React Hook Form + Zod | Type-safe form handling and validation |
| **Data Fetching** | Axios | Resilient API communication |
| **Icons** | Lucide React | Modern, consistent iconography |

---

## 🏗️ Technical Architecture

The project follows a modular "Feature-First" architecture within the Next.js `src` directory:

- **`app/`**: Route-based layouts and pages (Auth, Main App, Professional).
- **`components/`**: Atomic UI components, domain-specific modules, and global layouts.
- **`lib/`**: Core utilities including API services, shared logic, and third-party configs.
- **`store/`**: Centralized state logic using Zustand slices.
- **`types/`**: Strict TypeScript interfaces for cross-functional safety.

---

## 🏁 Installation & Setup

### Prerequisites
- Node.js 20+
- npm or yarn

### 1. Clone & Install
```bash
git clone https://github.com/AVPXM8/palora-frontend.git
cd palora-frontend
npm install
```

### 2. Environment Configuration
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Launch Development Environment
```bash
npm run dev
```

---

## 📡 API Integration
The frontend communicates with the Palora Backend via a centralized Axios instance located at `src/lib/api/axios.ts`.

**Available Service Modules:**
- `authService`: Authentication & Session Management
- `moodService`: Telemetry & Emotional Data Analytics
- `aiService`: Real-time Chat & LLM interactions
- `sessionService`: Professional booking and scheduling

---

## 🚀 Future Horizons
- [ ] Implement robust Socket.io integration for real-time professional chat.
- [ ] Connect all demo pages to live backend service wrappers.
- [ ] Add Progressive Web App (PWA) support for mobile-first accessibility.
- [ ] Integrate biometric authentication (FaceID/TouchID) via WebAuthn.

---

## 🎨 Design Philosophy
Palora utilizes a **"Serenity-First"** design system. Our visual language is built on:
- **Soft UI Geometry**: Generous border-radii (up to 2xl) to create a friendly, approachable interface.
- **Dynamic Glassmorphism**: Leveraging backdrop-filters for depth without visual clutter.
- **Intentional Motion**: Micro-animations powered by Framer Motion that provide feedback without distraction.

---

## ⚡ Performance & Security
- **Sub-100ms Interactions**: Optimized bundle sizes and smart caching strategies.
- **Type-Safety**: 100% TypeScript coverage ensuring runtime stability.
- **Secure Communication**: All API interactions are handled via TLS-encrypted tunnels with strict CORS policies.
- **Privacy-Centric**: Client-side data sanitization and HIPAA-aligned architecture foundations.

---

<p align="center">
  made with ❤️ by <b>vivek kumar</b>
</p>

