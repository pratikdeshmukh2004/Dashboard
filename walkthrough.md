# CCMS Dashboard Implementation Walkthrough

I have created and successfully started the CCMS Dashboard application with live data fetching.

## Modules Implemented

### 1. Authentication
- **Login Page**: `app/login/page.js`
- **Logic**: Mocked authentication using credentials from the PRD.
- **Credentials**:
  - User: `tvtl`, Pass: `mlilvt2k20`
  - User: `slcdemo`, Pass: `slcdemo123`
- **Status**: Fully functional. Root URL redirects to login.

### 2. Dashboard
- **Overview**: `app/dashboard/page.js` (Client-side with React Query)
- **Layout**: Fixed sidebar with scrollable content area.
- **Stats**: Displays Total Devices, Active Alerts, Total Energy, and Load Status.
- **Charts**:
  - **Status Distribution**: Pie chart showing ON/OFF status.
  - **Top Consumers**: Bar chart showing top 5 energy consuming pillars.
  - **Alerts Breakdown**: Pie chart of alert types.
  - **Phase Load**: Bar chart of load per phase (R, Y, B).
- **Map View**: Interactive map showing device locations with status indicators.
- **Data Integration**: 
  - Fetches live data from `powerz.in` APIs via `/api/dashboard` endpoint
  - Auto-refreshes every 30 seconds using React Query
  - Shows loading skeletons during data fetch

### 3. Device Management
- **Page**: `app/dashboard/devices/page.js` (Client-side with React Query)
- **Filtering**: 
  - **Pillar ID**: Dropdown with all available pillars.
  - **Location**: Dropdown of all available locations.
  - **Status**: ON/OFF dropdown.
  - **Alerts**: Active/None dropdown.
- **Layout**: Responsive grid of filters (single row on desktop).
- **UI**: Explicit text colors for better visibility.
- **Features**: 
  - Paginated table of devices
  - Auto-refreshes every 30 seconds
  - Loading states with skeletons

### 4. Complaint Management
- **Page**: `app/dashboard/complaints/page.js`
- **Visualization**: Pie chart showing Ticket Status Distribution.
- **Filtering**: Filter tickets by Status (Open, In Progress, Resolved, Closed).
- **Features**: Ticketing system with error boundary.

### 5. Sidebar
- **Navigation**: Links to Dashboard, Devices, and Complaints.
- **Footer**: Displays User Profile (Avatar, Name, Email) and Logout button.

## Technical Details

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Data Fetching**: 
  - **Client-Side**: React Query (`@tanstack/react-query`) with 30s refetch interval
  - **API Route**: `/api/dashboard` endpoint
  - **Source**: Live data from `powerz.in` APIs
- **Charts**: Recharts library
- **Map**: React-Leaflet (Client-side only)

## Key Features

✅ **Live Data Updates**: Auto-refresh every 30 seconds  
✅ **Loading States**: Skeleton loaders for better UX  
✅ **Error Handling**: Graceful error messages  
✅ **Caching**: Smart caching with React Query  

## Status

- **NVM Configuration**: Added to `.zshrc`.
- **Dependencies**: Installed via `npm install`.
- **Server**: Running at `http://localhost:3001`.

> [!NOTE]
> The application now uses client-side data fetching with React Query for real-time updates. Data automatically refreshes every 30 seconds without page reload.
