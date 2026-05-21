# Imer 🍅

Imer is a premium, frameless Pomodoro desktop application built with web technologies. It features a transparent, unobtrusive widget design tailored to keep you focused without cluttering your screen, and a main dashboard to manage your productivity settings.

## Features

- **Frameless & Transparent Widget:** A minimal circular or square timer that floats on your screen seamlessly.
- **Customizable Dashboard:** Manage your Pomodoro sessions, themes, and timer settings from a beautiful control center.
- **Synchronized State:** Real-time updates between the main dashboard and the active widget.
- **Modern Tech Stack:** Built with Electron, React, TypeScript, Vite, and Tailwind CSS.
- **Premium Aesthetics:** Uses high-quality themes (e.g., Sakura) and fluid animations.

## Tech Stack

- **Electron** - Native desktop application wrapper
- **React + Vite** - Fast, modern frontend framework and bundler
- **TypeScript** - Strongly typed JavaScript
- **Tailwind CSS** - Utility-first CSS framework for rapid styling

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd "pomodoro app"
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Run the application in development mode:
   ```bash
   npm run dev
   ```
   This will start both the Vite dev server and the Electron app.

### Building for Production

To package the application for your operating system, run:
```bash
npm run build
```

## Usage

- Launching the app opens the **Dashboard** by default, where you can configure the Pomodoro timer settings.
- Start the timer, which minimizes the main dashboard and opens the **Widget**.
- The Widget can be dragged around your screen (using the translucent handle/background areas) and pinned over other windows.

## License

This project is licensed under the MIT License.
