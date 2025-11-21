# CCMS Dashboard

This is a Next.js application for the Centralized Control and Monitoring System (CCMS).

## Prerequisites

- Node.js 18.17 or later
- npm (Node Package Manager)

## Setup

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Features

- **Secure Login**: Project-based login (Mocked credentials provided in PRD).
  - `tvtl` / `mlilvt2k20`
  - `slcdemo` / `slcdemo123`
  - `odishaadmin` / `spzodisha`
- **Unified Dashboard**: Real-time data visualization from JSON sources.
- **Complaint Management**: Ticketing system for tracking issues.
- **Responsive Design**: Works on desktop and mobile.

## Data Sources

The application reads data from `instant.json` and `master.json` located in the project root.
- `instant.json`: Real-time device status.
- `master.json`: Static device information.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable React components.
- `lib/`: Utility functions (Data fetching).
- `public/`: Static assets.
