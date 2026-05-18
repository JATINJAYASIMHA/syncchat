# SyncChat – Real-Time Cloud Chat Application

## Live Deployment

🌐 Live URL:  
https://fir-chat-app-a3ec0.web.app

---

# Project Overview

SyncChat is a real-time cloud-based messaging application built using React and Firebase. The application allows multiple users to communicate instantly using Google Authentication and Firestore’s real-time database capabilities.

The project demonstrates:
- Cloud-hosted application deployment
- Real-time database synchronization
- Serverless architecture
- User authentication
- Multi-user communication

---

# Features

- Real-time messaging
- Google Sign-In authentication
- Multi-user chat support
- Live synchronization using Firestore
- Responsive modern UI
- User avatars and online indicators
- Cloud deployment using Firebase Hosting

---

# Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Firebase Authentication | Google Sign-In |
| Firestore Database | Real-time cloud database |
| Firebase Hosting | Cloud deployment |
| CSS Inline Styling | UI Design |

---

# Cloud Computing Concepts Implemented

- Serverless architecture
- Cloud database management
- Real-time synchronization
- Authentication as a Service
- Cloud hosting and deployment

---

# AWS Services vs Implemented Firebase Services

| Original AWS Guideline | Implemented Using Firebase |
|---|---|
| AWS Lambda | Firebase Authentication + Firestore |
| API Gateway WebSockets | Firestore Real-Time Listeners (`onSnapshot`) |
| DynamoDB | Firestore Database |
| AWS Hosting | Firebase Hosting |

---

# Why Firebase Was Used Instead of AWS

Firebase was used as an alternative cloud platform to simplify:
- real-time communication
- authentication
- cloud hosting
- database synchronization

while still maintaining serverless cloud architecture principles.

Firestore real-time listeners were used instead of WebSocket APIs to achieve instant multi-user message synchronization without managing backend servers.

---

# Architecture

```text
React Frontend
       ↓
Firebase Authentication
       ↓
Firestore Real-Time Database
       ↓
Firebase Hosting
```

---

# Installation and Setup

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/syncchat.git
```

## Navigate to Project

```bash
cd syncchat
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm start
```

---

# Firebase Setup

1. Create a Firebase project
2. Enable Google Authentication
3. Enable Firestore Database
4. Add Firebase configuration in `firebase.js`

---

# Deployment

The application is deployed using Firebase Hosting.

Deploy command:

```bash
firebase deploy
```

---

# Future Enhancements

- Private chat rooms
- File sharing
- Emoji reactions
- Typing indicators
- Push notifications
- Voice/video calling
- Message encryption

---

# Project Title

## Serverless Real-Time Chat Application using Firebase

---

# Author

Jathin V N
