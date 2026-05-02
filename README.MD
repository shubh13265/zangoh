# AI Agent Supervisor Dashboard - Zangoh Challenge

![Dashboard Preview](frontend-starter/public/logo192.png) 

A premium, real-time workstation designed for human supervisors to monitor, intervene, and improve AI customer service agents. Built for the Zangoh AI Agent Supervisor Workstation Challenge.

## 🚀 Repository & Author
- **GitHub Repository**: [shubh13265/zangoh](https://github.com/shubh13265/zangoh.git)
- **Developer**: [shubh13265](https://github.com/shubh13265)

## ✨ Features Implemented

### 1. Real-time Supervisor Dashboard
- **Live Metrics**: SSE-powered stream for active conversations, escalation rates, and CSAT scores.
- **Pro Dashboard Table**: Figma-aligned table view with status pills (Active, Waiting, Resolved, Escalated), customer avatars, and message previews.
- **Figma Parity**: High-fidelity UI using Chakra UI with premium aesthetics and responsive design.

### 2. Advanced Intervention Interface
- **Take Over Workflow**: Smooth transition from AI-control to human-supervisor control.
- **Three-Column Conversation View**:
  - **Left Sidebar**: Quick-access list of all active customer conversations.
  - **Center Chat**: Real-time conversation history with distinct message bubbles for Customer, Agent, and Supervisor.
  - **Right Sidebar**: Detailed customer profile, conversation metrics, and feedback management.
- **Multi-modal Input**: Supports typing, voice-to-text (Web Speech API), and variable-injected response templates.
- **Return to AI**: Release control back to the AI agent with mandatory feedback notes for continuous learning.

### 3. Response Template System
- **3-Column Template Selector**: Sidebar navigation, grid gallery, and live preview window.
- **Dynamic Variables**: Templates support auto-injected variables like `{{customerName}}`.
- **Figma Design Parity**: Custom preview bubble with "Chat" badges and primary-action buttons.

### 4. Robust Real-time Backend
- **WebSocket Synchronization**: Instant status updates across the entire workstation.
- **Broadcast System**: Centralized event broadcasting for seamless UI state updates.
- **Persistence**: MongoDB-backed storage for conversations, messages, and intervention logs.

## 🛠 Tech Stack
- **Frontend**: React.js, Chakra UI, Framer Motion, React Icons.
- **Backend**: Node.js, Express, MongoDB, WebSocket (ws).
- **APIs**: SSE (Server-Sent Events), Web Speech API.

## 🏃 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or via Atlas)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/shubh13265/zangoh.git
   cd zangoh
   ```

2. **Backend Setup**
   ```bash
   cd backend-starter
   npm install
   # Create a .env file or use defaults
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd frontend-starter
   npm install
   npm start
   ```

4. **Access the Dashboard**
   - Workstation: `http://localhost:3000`
   - API Server: `http://localhost:8080`

## 📝 License
This project was developed for the Zangoh AI Agent Supervisor Challenge. All rights reserved.
