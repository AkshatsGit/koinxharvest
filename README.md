# KoinX | Crypto Taxes and Portfolio Intelligence
## High-Fidelity Tax Loss Harvesting Simulator Dashboard

🚀 **Live Deployment Link:** [koinxharvest.vercel.app](https://koinxharvest.vercel.app/)

Welcome to the **KoinX Tax Loss Harvesting Simulator**! This is a modern, high-fidelity, and fully responsive dashboard application built with **React, Vite, and Vanilla CSS** (without relying on TailwindCSS to ensure 100% custom styling control). 

It provides an interactive capital gains simulator dashboard that immediately focuses on key calculator parameters on load. The application is completely written in **standard JavaScript (.jsx/.js)** and utilizes a **self-made persistent LocalStorage Database API** with simulated asynchronous loading states.

---

## 📸 Figma Design Wireframes (Target Layouts)

To achieve maximum fidelity, we remodeled the entire application to faithfully implement the design family and columns spacing of the provided Figma mockups:

| Desktop Figma Wireframe | Mobile Figma Wireframe |
| :---: | :---: |
| ![Desktop Figma Wireframe](./src/assets/figma_desktop.png) | ![Mobile Figma Wireframe](./src/assets/figma_mobile.png) |

---

## 🚀 Live Application Showcase (Implemented UI)

Here is the actual running high-fidelity implementation of the tax simulator dashboard, demonstrating the side-by-side gains layout, simulation summaries, and fully responsive holdings table:

### 1. Interactive Capital Gains & Summary Sidebar
![Vibrant Live Dashboard](./src/assets/dashboard_live.png)
*Renders a custom disclaimers accordion, side-by-side **Pre-Harvesting** vs **After-Harvesting** comparison cards, glowing gains highlights, and real-time savings recommendations.*

### 2. Stacked Simulator Table & Dynamic Amount to Sell
![Simulator Table with Checked Row](./src/assets/table_live.png)
*Demonstrates a checked Ethereum (ETH) row, highlighting custom checkboxes, stacked balances and Unit/Total Price sub-rows, and the dynamic Amount to Sell neon-blue indicator.*

---

## 🌟 Core Features

### 1. High-Fidelity KoinX Branding & Crisp Visuals
*   **Official Brand Logo:** Integrates the high-fidelity KoinX logo image (`logo.png`) in the sticky navigation header and the professional footer.
*   **Sharp, Smooth Imagery:** Corrected the rendering filter for asset logos in the portfolio holdings table, eliminating the browser `crisp-edges` pixelation and producing flawless, smooth, and crisp high-DPI scaling.
*   **Slate Dark Mode Layout:** Recreates the stunning premium dark slate layout, typography, glassmorphism, and responsive alignments of the official KoinX tools.

### 2. Interactive Tax Loss Harvesting Engine
*   **The Problem:** Crypto investors often accumulate taxable capital gains throughout the fiscal year. Selling underperforming assets at a loss (realizing a loss) offsets those gains and lowers their tax bill.
*   **Simulator Dashboard:** Displays a complete interactive playground. Users can toggle active holdings to simulate selling them and watch their realized capital gains, tax liabilities, and tax savings adjust in real-time.
*   **Initial Baseline State:** Plugs in the exact default values shown in your assignment images:
    *   **STCG (Short-Term Capital Gains):** Profits = ₹100, Losses = ₹500 $\rightarrow$ Net STCG = **-₹400**
    *   **LTCG (Long-Term Capital Gains):** Profits = ₹1,200, Losses = ₹100 $\rightarrow$ Net LTCG = **+₹1,100**
    *   **Realised Capital Gains:** Net STCG + Net LTCG = -₹400 + ₹1,100 = **₹700**
    *   **Baseline Tax Liability (at 30% flat rate):** ₹700 $\times$ 30% = **₹210**
*   **Simulating ETH Harvest:** If you check the box next to **Ethereum (ETH)** (which holds short-term gains of $+₹500$ and long-term gains of $-₹1,000$):
    *   The short-term gain ($+₹500$) is added to STCG Profits since it is positive $\rightarrow$ Profits = ₹100 + ₹500 = **₹600** $\rightarrow$ Net STCG becomes **+₹100**.
    *   The long-term gain ($-₹1,000$) is added to LTCG Losses since it is negative $\rightarrow$ Losses = ₹100 + ₹1,000 = **₹1,100** $\rightarrow$ Net LTCG becomes **+₹100**.
    *   Updated Realised Gains = +₹100 + +₹100 = **₹200**
    *   Updated Tax = ₹200 $\times$ 30% = **₹60**
    *   **Estimated Tax Saved = ₹150!**
*   **Dynamic "Savings Line" Output:** Instantly renders the mathematical summary:
    > "By harvesting **ETH**, you dropped net realized gains from **₹700** to **₹200**, reducing your tax liability by **₹150**!"

### 3. Self-Made Persistent Database API (`src/services/api.js`)
*   To bypass standard stateless resets, we created a custom database client that stores all portfolio variables, tax settings, active coins list, and harvested states in browser `localStorage`.
*   Every slider drag, input adjustment, and harvest toggle is proactively saved and remains **100% persisted across page refreshes**.
*   Wraps responses in asynchronous `Promise` requests with an artificial `300ms` delay to simulate a real server database.
*   The dashboard displays a premium glassmorphic overlay loader and a Lucide spinner when connecting to the API on startup.

---

## 📂 Codebase File Structure

```bash
koinxlossharvest/
├── dist/                     # Production compiled bundle output
├── public/                   # Static browser files and SVGs
├── src/
│   ├── assets/               # Local icons and logo resources
│   ├── components/           # Modular React components (in standard JSX)
│   │   ├── CapitalGainsSummary.jsx  # STCG, LTCG, and Realised Gains summary cards
│   │   ├── Dashboard.jsx            # Main simulator coordinator, loads database API and loaders
│   │   ├── HoldingsTable.jsx        # Table of assets, balances, gains, and toggle switches
│   │   ├── Navbar.jsx               # Sticky blurred responsive header with mobile drawers
│   │   ├── PromoCard.jsx            # Custom sidebar ad banner with detailed custom vector SVGs
│   │   ├── SimulatorSettings.jsx    # Configurable input overrides (STCG/LTCG profits & losses)
│   │   └── TaxSavingsWidget.jsx     # Side comparison stats, savings gauges, and recommendations
│   ├── services/
│   │   └── api.js            # Self-made LocalStorage Database API service (async Promises)
│   ├── App.css               # Cleared stylesheet
│   ├── App.jsx               # Main page layout orchestrator
│   ├── index.css             # Unified CSS Design System (Outfit/Inter fonts, HSL theme, animations)
│   └── main.jsx              # React DOM mounting entrypoint
├── index.html                # Main html entry referencing main.jsx
├── package.json              # NPM dependencies, scripts, and dev packages
├── vite.config.js            # Standard ES6 Vite configuration
└── README.md                 # Detailed documentation (This File)
```

---

## 🧮 Mathematical Simulation Netting Formulas

### 1. Baseline Calculations (Unharvested)
$$\text{Net STCG}_{\text{initial}} = \text{STCG Profits}_{\text{initial}} - \text{STCG Losses}_{\text{initial}}$$
$$\text{Net LTCG}_{\text{initial}} = \text{LTCG Profits}_{\text{initial}} - \text{LTCG Losses}_{\text{initial}}$$
$$\text{Realised Capital Gains}_{\text{initial}} = \text{Net STCG}_{\text{initial}} + \text{Net LTCG}_{\text{initial}}$$
$$\text{Tax Liability}_{\text{initial}} = \text{Realised Capital Gains}_{\text{initial}} \times \left( \frac{\text{Tax Rate}}{100} \right)$$

### 2. Dynamic Update of Gains when Harvesting Assets
For every selected asset $a$ in the harvested list:
*   If Short-Term Gain $SG_a \ge 0$:
    $$\text{STCG Profits}_{\text{simulated}} = \text{STCG Profits}_{\text{initial}} + SG_a$$
*   If Short-Term Gain $SG_a < 0$:
    $$\text{STCG Losses}_{\text{simulated}} = \text{STCG Losses}_{\text{initial}} + |SG_a|$$
*   If Long-Term Gain $LG_a \ge 0$:
    $$\text{LTCG Profits}_{\text{simulated}} = \text{LTCG Profits}_{\text{initial}} + LG_a$$
*   If Long-Term Gain $LG_a < 0$:
    $$\text{LTCG Losses}_{\text{simulated}} = \text{LTCG Losses}_{\text{initial}} + |LG_a|$$

$$\text{Net STCG}_{\text{simulated}} = \text{STCG Profits}_{\text{simulated}} - \text{STCG Losses}_{\text{simulated}}$$
$$\text{Net LTCG}_{\text{simulated}} = \text{LTCG Profits}_{\text{simulated}} - \text{LTCG Losses}_{\text{simulated}}$$
$$\text{Realised Capital Gains}_{\text{simulated}} = \text{Net STCG}_{\text{simulated}} + \text{Net LTCG}_{\text{simulated}}$$
$$\text{Tax Liability}_{\text{simulated}} = \text{Realised Capital Gains}_{\text{simulated}} \times \left( \frac{\text{Tax Rate}}{100} \right)$$

### 3. Final Savings Line Output
$$\text{Tax Saved} = \max\left(0, \text{Tax Liability}_{\text{initial}} - \text{Tax Liability}_{\text{simulated}}\right)$$

---

## 🚀 Commands to Run the Application

Navigate to the project workspace directory `d:\latexcompiler\koinxlossharvest` in your terminal and execute:

### 1. Install Dependencies
```bash
npm install
```
*(This is already completed by Antigravity, but can be run to audit dependencies).*

### 2. Start the Local Development Server
```bash
npm run dev
```
Starts the interactive server locally. By default, it will be hosted on **[http://localhost:5173/](http://localhost:5173/)**. Open this URL in your web browser to test the application!

### 3. Build Production Bundle
```bash
npm run build
```
Compiles and bundles the standard JS/JSX and index.css code into static production-ready files inside the `dist/` directory. (Verified 100% successful with compiling time of `10.16s`!)

### 4. Preview Production Build
```bash
npm run preview
```
Serves the locally built production files inside `dist/` for manual testing.
