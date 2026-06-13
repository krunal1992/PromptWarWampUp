# 🍳 ChefPlan: Meal Planner & Budget Feasibility Tool

ChefPlan is a premium, lightweight, responsive single-page web application designed to help users structure their daily meals (Breakfast, Lunch, and Dinner), automatically aggregate categorized grocery lists, easily swap ingredients using smart substitutions, evaluate budget feasibility in real-time, and checklist cooking preparation steps.

---

## ✨ Key Features

1. **Structured Meal Planning Flow**: Select from curated breakfast, lunch, and dinner recipes. View estimated preparation times and baseline costs instantly.
2. **Dynamic Grocery List Generator**: Merges duplicate ingredients automatically, computes total costs, and groups them cleanly by category (e.g. Produce, Protein, Dairy, Pantry).
3. **Smart Substitution & Dietary Toggles**: Easily swap common ingredients inline (e.g. Eggs ➡️ Flax Seed Meal, Wheat Bread ➡️ Gluten-Free Bread, Salmon ➡️ Tofu). Calculations adjust costs, factors, and weights in real-time.
4. **Live Budget Feasibility Board**: Set your custom daily budget. Visual indicators transition dynamically (Green ➡️ Orange ➡️ Red Alert) to warn you when selection costs exceed the set threshold.
5. **Interactive Cooking To-Do List**: Aggregates the prep and cooking steps for all selected meals with step-by-step progress tracking.
6. **State Persistence**: Selected meals, custom budget limits, substitutions, grocery checks, and cooking steps are automatically persisted in `localStorage`.
7. **Premium Design Theme**: Rich styling, smooth micro-animations, glassmorphism, responsive grid layouts, and a dedicated Dark/Light Mode toggle.

---

## 🛠️ Architecture & Tech Stack

- **Structure**: Semantic [HTML5](file:///c:/Krunal/AIProjects/PromptWars/index.html) markup adhering to Web Content Accessibility Guidelines (WCAG).
- **Styling**: Vanilla [CSS3](file:///c:/Krunal/AIProjects/PromptWars/styles.css) with Custom Property variables for clean Dark/Light theme switching, focus visibility rings, and fluid layouts.
- **Application Logic**: Modular, object-oriented [JavaScript (ES6+)](file:///c:/Krunal/AIProjects/PromptWars/app.js) with isolated functions for compilation and calculation logic.
- **Data Model**: Configured recipe schema in [recipes.js](file:///c:/Krunal/AIProjects/PromptWars/recipes.js) representing categories, quantities, unit prices, and substitution parameters.

---

## ♿ Accessibility (A11y) & Security

- **Accessible Landmark Navigation**: Utilizes `<header>`, `<main>`, `<section>`, and `<footer>` elements correctly.
- **Skip Link Navigation**: Accessible "Skip to main content" link for keyboard users.
- **Screen Reader Friendly**: Uses ARIA tags (`aria-live="polite"`, `role="progressbar"`, etc.) and `.sr-only` descriptive classes.
- **Visible Focus Outlines**: Clear high-contrast focus rings when navigating elements using keyboard keys.
- **Secure Handling**: Strict text content rendering instead of unsafe evaluations or raw template string concatenation to prevent Cross-Site Scripting (XSS) risks.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (recommended for running the static development server)

### Start Development Server
1. Clone or open the workspace.
2. Run the start command:
   ```bash
   # On macOS/Linux or standard Command Prompt:
   npm start

   # On Windows PowerShell (if execution policy script limits are hit):
   npm.cmd start
   # or
   cmd /c "npm start"
   ```
3. Open your browser and navigate to: [http://localhost:8080](http://localhost:8080)

---

## 🧪 Running Automated Tests

ChefPlan features an built-in, browser-based test suite that validates budget limit thresholds, grocery item merging, and substitution mathematics.

1. Navigate to: [http://localhost:8080/test-runner.html](http://localhost:8080/test-runner.html)
2. The tests run automatically. Click **Run Suite** to trigger a manual check.
3. Code file references: [app.test.js](file:///c:/Krunal/AIProjects/PromptWars/app.test.js) and [test-runner.html](file:///c:/Krunal/AIProjects/PromptWars/test-runner.html).
