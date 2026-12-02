<div align="center">

  <img src="./assets/images/foodpinlogo.png" alt="FoodPin Logo" width="120" />

  <p>
    <strong>A modern, beautiful restaurant discovery and review application.</strong>
  </p>

  <p>
    <a href="https://expo.dev/">
      <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
    </a>
    <a href="https://reactnative.dev/">
      <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native" />
    </a>
    <a href="https://www.typescriptlang.org/">
      <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    </a>
  </p>

  <p>
    <a href="#-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-screenshots">Screenshots</a> •
    <a href="#-contributing">Contributing</a>
  </p>

  <br />

</div>

---

## 📖 Overview

**FoodPin** is a premium mobile application designed to help users discover the best places to eat. With a sleek, glassmorphism-inspired UI and smooth animations, it offers a delightful user experience for finding restaurants, viewing details, and managing favorites.

## ✨ Features

| Feature | Description |
| :--- | :--- |
| **🔐 Authentication** | Secure Login and Signup with JWT and secure storage. |
| **🗺️ Interactive Maps** | Explore restaurants on a free OpenStreetMap map (Leaflet) — no API key needed. |
| **🔍 Smart Search** | Real-time search by restaurant name or cuisine type. |
| **👤 User Profiles** | Personalized profile management and saved places. |
| **🌗 Dark/Light Mode** | Automatic theme switching based on system preferences. |
| **🎨 Modern UI** | Beautiful animations and a polished, responsive design. |

## 🛠 Tech Stack

<details>
  <summary><strong>Click to view detailed Tech Stack</strong></summary>
  <br />

  | Category | Technology | Description |
  | :--- | :--- | :--- |
  | **Core** | React Native | Cross-platform mobile framework |
  | **Platform** | Expo (SDK 52) | Development platform and tools |
  | **Language** | TypeScript | Static type checking |
  | **Navigation** | Expo Router | File-based routing system |
  | **Styling** | StyleSheet | Native styling with custom theme context |
  | **Animations** | Reanimated | High-performance animations |
  | **Maps** | React Native Maps | Map integration |
  | **Networking** | Axios | Promise-based HTTP client |
  | **Storage** | Secure Store | Encrypted local storage |

</details>

## 🚀 Getting Started

<details>
  <summary><strong>Installation & Setup Guide</strong></summary>
  <br />

  ### Prerequisites
  - [Node.js](https://nodejs.org/) (LTS)
  - [Expo Go](https://expo.dev/go) on your phone

  ### 1. Clone the repository
  ```bash
  git clone https://github.com/yourusername/foodpin.git
  cd foodpin
  ```

  ### 2. Install dependencies
  ```bash
  npm install
  ```

  ### 3. Set up and start the backend
  Create `backend/.env`:
  ```env
  MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/foodpin
  JWT_SECRET=a_long_random_string
  PORT=5000
  ```
  Then run it:
  ```bash
  cd backend
  npm install
  npm run dev
  ```

  ### 4. Configure the app
  Create a `.env` file in the project root:
  ```env
  # URL of the backend. On a physical phone use your computer's LAN IP,
  # e.g. http://192.168.1.20:5000 — "localhost" only works on the iOS simulator
  # and the Android emulator falls back to http://10.0.2.2:5000.
  EXPO_PUBLIC_API_URL=http://192.168.1.20:5000
  ```

  No map API keys are needed. The map is Leaflet showing OpenFreeMap's free
  vector tiles (OpenStreetMap data), with plain OpenStreetMap tiles on devices
  without WebGL. Restaurant search uses Photon (photon.komoot.io), a free
  OpenStreetMap search API, and falls back to the Overpass API if Photon is down.
  Set `PHOTON_URL` / `OVERPASS_URL` in `backend/.env` to use self-hosted servers.

  ### 5. Run the App
  ```bash
  npx expo start
  ```
  Scan the QR code with Expo Go to launch!

</details>

## 🐳 Running the Backend with Docker

The backend ships as a Docker stack: **MongoDB**, the **API** (any number of
replicas) and an **nginx** load balancer in front of them.

```bash
cp .env.docker.example .env.docker   # then set JWT_SECRET (32+ characters)
docker compose up -d --build         # API at http://localhost:8080
```

| Task | Command |
|---|---|
| Scale the API to 4 replicas | `docker compose up -d --scale api=4` |
| Follow API logs | `docker compose logs -f api` |
| Rebuild and restart the API after a code change | `docker compose up -d --build api` |
| Stop (keeps the database) | `docker compose down` |
| Stop and delete the database | `docker compose down -v` |

Point the app at the stack with `EXPO_PUBLIC_API_URL=http://<your-computer's-LAN-IP>:8080`.

How it is set up for scaling:
- **Stateless API replicas.** Logins are JWTs and all data lives in MongoDB, so
  any replica can serve any request. nginx re-resolves the `api` service through
  Docker DNS, so new replicas get traffic without a restart.
- **Health checks.** `GET /health/live` (process up) and `GET /health/ready`
  (database connected). Docker restarts unhealthy containers, and nginx only
  starts once the API is ready.
- **Graceful shutdown.** On `SIGTERM` the API finishes in-flight requests and
  closes its database connection before exiting.
- **Validated config.** All environment variables are read in
  `backend/src/config/env.ts`. In production the API refuses to start without a
  strong `JWT_SECRET`.
- **Small, non-root image.** A multi-stage build ships only compiled JS and
  production dependencies.
- **Managed database.** To use MongoDB Atlas, set `MONGO_URI` in `.env.docker`.
  The bundled `mongo` service can then be removed.

Each replica caches map-search results in memory, so caches aren't shared
between replicas. That's fine at this size. Add Redis if search traffic grows a lot.

## 📱 Screenshots

<details>
  <summary><strong>View App Screenshots</strong></summary>
  <br />

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="https://via.placeholder.com/200x400?text=Login+Screen" alt="Login Screen" width="200"/>
        <br />
        <em>Login</em>
      </td>
      <td align="center">
        <img src="https://via.placeholder.com/200x400?text=Home+Screen" alt="Home Screen" width="200"/>
        <br />
        <em>Home</em>
      </td>
      <td align="center">
        <img src="https://via.placeholder.com/200x400?text=Map+View" alt="Map View" width="200"/>
        <br />
        <em>Map Search</em>
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="https://via.placeholder.com/200x400?text=Restaurant+Detail" alt="Restaurant Detail" width="200"/>
        <br />
        <em>Details</em>
      </td>
      <td align="center">
        <img src="https://via.placeholder.com/200x400?text=Profile" alt="Profile" width="200"/>
        <br />
        <em>Profile</em>
      </td>
      <td align="center">
        <img src="https://via.placeholder.com/200x400?text=Dark+Mode" alt="Dark Mode" width="200"/>
        <br />
        <em>Dark Mode</em>
      </td>
    </tr>
  </table>
</div>

</details>

## 📂 Project Structure

```
foodpin/
├── app/                 # 📱 Screens & Navigation
├── src/
│   ├── components/      # 🧩 Reusable UI Components
│   ├── constants/       # 🎨 Theme & Config
│   ├── context/         # 🧠 State Management
│   ├── services/        # 🌐 API Services
│   └── utils/           # 🛠 Helpers
└── assets/              # 🖼 Images & Fonts
```

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
  <p>Made with ❤️ by the FoodPin Team</p>
  <p>
    <a href="https://github.com/yourusername/foodpin/stargazers">
      <img src="https://img.shields.io/github/stars/yourusername/foodpin?style=social" alt="Star this repo" />
    </a>
  </p>
</div>
