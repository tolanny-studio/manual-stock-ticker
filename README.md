# 📈 QtechAI – Stock Price Simulator

A modern, responsive stock ticker simulator built with **HTML, CSS, TypeScript, and Vite**.

QtechAI simulates stock price movements by generating random prices at regular intervals. It provides a simple way to observe price changes through visual indicators while displaying a live-updating clock.

> **Disclaimer:** This application is a stock market simulation project. It does not retrieve real-time stock market data and should not be used for investment decisions.

## 🚀 Live Demo

[View Live Application](YOUR_VERCEL_URL)

## 📸 Project Overview

QtechAI is designed with a clean, modern interface inspired by financial market dashboards. It provides a visual representation of a company's stock information and simulated price movements.

## ✨ Features

- **Simulated Stock Prices:** Generates random stock prices automatically.
- **Automatic Price Updates:** Refreshes stock prices every 5 seconds.
- **Visual Price Indicators:** Displays green when prices increase, red when they decrease, and yellow when they remain unchanged.
- **Live Clock:** Displays the current time and updates every second.
- **Responsive Design:** Adapts to different screen sizes.
- **Custom Branding:** Includes a reusable SVG logo and browser favicon.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| TypeScript | Application logic and DOM manipulation |
| Vite | Development server and build tool |
| SVG | Scalable application logo and favicon |

## 📂 Project Structure

```text
manual-stock-ticker/
│
├── public/
│   └── qtechai-logo.svg
│
├── src/
│   ├── main.ts
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the Project

```bash
cd manual-stock-ticker
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## 🏗️ Build for Production

To create an optimized production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🧠 What I Learned

Building this project provided practical experience with:

- Using TypeScript to structure application data and manage DOM interactions.
- Working with JavaScript's `Math.random()` to generate simulated stock prices.
- Using `setInterval()` to schedule automatic updates.
- Comparing current and previous values to determine price movements.
- Dynamically manipulating CSS classes based on application state.
- Working with SVG assets for scalable branding.
- Building and preparing a Vite application for deployment.

## 🔮 Future Improvements

Potential enhancements include:

- Integrating a real stock market API.
- Displaying historical stock price charts.
- Supporting multiple companies and stock symbols.
- Adding percentage change and market statistics.
- Implementing user-selected time intervals.

## 👨‍💻 Author

**Taoheed Tolani Lawal**

Aspiring AI Engineer | Full-Stack Developer

- GitHub: [@tolanny-studio](https://github.com/tolanny-studio)
- Email: hellotolannystudio@gmail.com

---

**Built with curiosity, TypeScript, and a passion for learning.** 🚀