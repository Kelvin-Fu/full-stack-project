# Personal Planner

Personal Planner is a Node.js + Express web app that helps users:

- create and manage calendar events
- track finance/budget data
- authenticate with user accounts and sessions

## Tech Stack

- Node.js
- Express
- MongoDB
- Vanilla JavaScript (frontend)

## Prerequisites

- Node.js 18+
- npm
- MongoDB (local), OR MongoDB Atlas

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Update .env with your values.

### Local MongoDB (default)

Use these minimum values in .env:

```env
PORT=8080
SESSION_SECRET=replace-with-a-long-random-string
MONGO_DATABASE=Project2600
MONGODB_LOCAL_URI=mongodb://127.0.0.1:27017/Project2600
```

Make sure your local MongoDB service is running.

### No MongoDB Demo Mode (Guest)

If MongoDB is not installed and you only need to open the main UI for demo/testing:

```env
OFFLINE_GUEST_MODE=true
```

Then use the Guest Login button on the login page.

### MongoDB Atlas (optional)

If you want cloud DB, configure either:

- MONGODB_URI directly
  or
- MONGO_SERVER, MONGO_USERNAME, MONGO_PASSWORD, MONGO_DATABASE

## Run

```bash
npm start
```

App URL:

- http://localhost:8080

## Project Structure

- server/: Express app bootstrap and server config
- controllers/: Route handlers
- models/: Data access and model factories
- views/: Static frontend pages, CSS, JS

## Known Behavior

- The app currently uses local MongoDB by default in models/util.js.
- To use Atlas, code paths must call getMongoClient(false).

## Recommended Next Improvements

- Move to a single MongoDB URI strategy (local vs cloud via env switch)
- Add request validation for auth and API inputs
- Add automated tests for auth and key routes
