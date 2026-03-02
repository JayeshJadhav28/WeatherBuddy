<div align="center">

<!-- LOGO / BANNER -->
<img src="assets/icons.svg" alt="WeatherBuddy Logo" width="80" height="80" />

# 🌤 WeatherBuddy

### Beautiful Real-Time Weather App — Forecasts, Themes & More

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Netlify](https://img.shields.io/badge/Deployed-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://weatherbuddy.windsurf.build/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

**[🚀 Live Demo](https://weatherbuddy.windsurf.build/) · [🌐 Portfolio](https://jayeshjadhav.com/) · [🐛 Report Bug](https://github.com/JayeshJadhav28/WeatherBuddy/issues) · [✨ Request Feature](https://github.com/JayeshJadhav28/WeatherBuddy/issues)**

<br/>

<!-- DEMO SCREENSHOT — Replace with actual screenshot/GIF -->
<img src="https://placehold.co/900x500/0f172a/38bdf8?text=WeatherBuddy+Demo+Screenshot" alt="WeatherBuddy Demo" width="90%" style="border-radius: 12px;" />

</div>

---

## 📌 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Project Structure](#-project-structure)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🧠 About

**WeatherBuddy** is a clean, visually stunning weather application that delivers real-time weather conditions and 5-day forecasts right in your browser. Featuring smooth animations, a dark/light theme toggle, and location-based search — it's your go-to weather companion.

> Search any city. Get the weather. Switch the vibe. 🌙☀️

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌡️ **Current Conditions** | Live temperature, humidity, wind speed & weather state |
| 📅 **5-Day Forecast** | Extended forecast with daily highs & lows |
| 🔍 **Location Search** | Search weather for any city worldwide |
| 🌙 **Dark / Light Theme** | Toggle between themes with smooth transitions |
| 📱 **Fully Responsive** | Optimized for mobile, tablet & desktop |
| ✨ **Smooth Animations** | CSS & JS-powered micro-interactions |

---

## 🛠 Tech Stack

<div align="center">

| Layer | Technology |
|---|---|
| **Markup** | HTML5 |
| **Styling** | CSS3 (Modular — main, animations, responsive) |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Backend** | Python (`server.py`) |
| **Weather Data** | OpenWeatherMap API (or equivalent) |
| **Deployment** | [Netlify](https://netlify.com/) |

</div>

---

## 🚀 Getting Started

### Prerequisites

```bash
# For frontend-only usage
A modern browser is all you need!

# For running the Python server
python >= 3.8
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/JayeshJadhav28/WeatherBuddy.git

# 2. Navigate into the project
cd WeatherBuddy

# 3. Install Python dependencies (if using server)
pip install -r requirements.txt

# 4. Set up your API key (see Configuration below)
cp config.example.js config.js
# Then edit config.js and add your API key

# 5a. Open directly in browser (static)
open index.html

# 5b. OR run the Python server
python server.py
```

---

## ⚙️ Configuration

Create your `config.js` from the example template:

```bash
cp config.example.js config.js
```

Then edit `config.js`:

```javascript
// config.js
const CONFIG = {
  API_KEY: "your_openweathermap_api_key_here",
  BASE_URL: "https://api.openweathermap.org/data/2.5",
  UNITS: "metric", // or "imperial"
};
```

> 🔑 Get a free API key at [openweathermap.org](https://openweathermap.org/api)
> ⚠️ **Never commit your real API key** — `config.js` is in `.gitignore`

---

## 📁 Project Structure

```
WeatherBuddy/
├── assets/
│   └── icons.svg              # Weather icon set
├── styles/
│   ├── main.css               # Core styles
│   ├── animations.css         # Animation styles
│   └── responsive.css         # Media queries
├── scripts/
│   ├── main.js                # App entry point
│   ├── weather.js             # API calls & data handling
│   └── animations.js         # UI animation logic
├── config.example.js          # ⭐ API key template (safe to commit)
├── index.html                 # Main HTML entry
├── server.py                  # Python backend server
├── requirements.txt           # Python dependencies
├── netlify.toml               # Netlify deployment config
└── package.json               # Project metadata
```

---

## 🌍 Deployment

WeatherBuddy is deployed on **Netlify**.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/JayeshJadhav28/WeatherBuddy)

**Set your API key as a Netlify environment variable (recommended):**
1. Go to Netlify Dashboard → Site Settings → Environment Variables
2. Add `WEATHER_API_KEY` = your actual key
3. Update `config.js` to read from the environment

---

## 🤝 Contributing

```bash
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
# Open a Pull Request 🚀
```

---

## 👤 Author

**Jayesh Jadhav**

[![GitHub](https://img.shields.io/badge/GitHub-JayeshJadhav28-181717?style=flat-square&logo=github)](https://github.com/JayeshJadhav28)
[![Portfolio](https://img.shields.io/badge/Portfolio-jayeshjadhav.com-0A66C2?style=flat-square&logo=google-chrome&logoColor=white)](https://jayeshjadhav.com/)

---

<div align="center">

⭐ **Found WeatherBuddy useful? Drop a star!** ⭐

Made with ❤️ and Vanilla JS

</div>