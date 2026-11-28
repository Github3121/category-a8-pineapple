<div align="center">
  <img src="./public/logo.png" alt="QurbaniHat logo" width="72" />
  <h1>QurbaniHat</h1>
  <p><strong>Find your Qurbani animal with confidence.</strong></p>
  <p>A responsive marketplace demo for browsing cows and goats from farms across Bangladesh.</p>
  <p>
    <a href="#features">Features</a> ·
    <a href="#routes">Routes</a> ·
    <a href="#getting-started">Getting started</a> ·
    <a href="#project-structure">Project structure</a>
  </p>
</div>

---

## Project overview

QurbaniHat helps people explore livestock listings in one place. Visitors can browse the catalog, compare prices, and view an animal's details. Account holders can sign in, manage their profile, and try the booking form.

> **Project status:** Not deployed yet. Booking is a front-end demonstration: submitting the form displays a confirmation toast and resets the fields, but the details are not sent or saved.

## Features

### Browse animals

- Explore sample cow and goat listings from `public/animals.json`.
- Sort the catalog by price, from low to high or high to low.
- Open a listing to view its price, breed, weight, age, category, location, description, and available photos.
- Navigate between listings and the catalog using the provided links and breadcrumbs.

### Account access

- Register and sign in with email and password using Better Auth.
- Google sign-in is available when Google OAuth credentials are configured.
- View the signed-in user's name, email, and profile photo.
- Update the profile name and photo on a separate page.
- Protected profile and animal-detail pages redirect signed-out visitors to the login page.

### Booking form demonstration

- Fill out a booking form while signed in.
- Receive success feedback through a toast; the form then clears.
- Booking information is not persisted to MongoDB or Local Storage and is not transmitted to a seller.

### Responsive interface

- Layouts adapt to mobile, tablet, and desktop screen sizes.
- The home page includes featured animals, breed highlights, Qurbani tips, and a booking guide.
- A custom 404 page helps visitors return home or browse the catalog.

## Routes

| Route | Description |
| --- | --- |
| `/` | Home page and marketplace highlights |
| `/animals` | Animal catalog and price sorting |
| `/details-page/[id]` | Animal information and booking form |
| `/login` | Email/password and optional Google sign-in |
| `/register` | Account registration |
| `/my-profile` | Signed-in user's profile |
| `/update-profile` | Update profile name and photo |
| `/api/auth/[...all]` | Better Auth API handler |

The earlier paths `/all-animals`, `/details/[id]`, and `/profile` remain available for compatibility.

## Data

Animal listings are stored as static sample data in `public/animals.json`; the app imports this file locally rather than fetching it from a remote service. Each listing can include:

`id`, `name`, `type`, `breed`, `price`, `weight`, `age`, `location`, `description`, `image`, `category`, and an optional `gallery`.

Authentication uses MongoDB through Better Auth. Booking submissions are separate from authentication and are not saved.

## Technology

| Technology | Use |
| --- | --- |
| Next.js App Router | Pages, routing, and application structure |
| React | Interactive UI |
| Tailwind CSS and DaisyUI | Responsive styling and UI utilities |
| Better Auth | Email/password and optional Google authentication |
| MongoDB adapter and driver | Better Auth data storage |
| `react-icons` | Interface icons |
| `react-toastify` | Booking form feedback |
| `animate.css` | 404 page animation |

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm
- A MongoDB connection for authentication

### Install dependencies

```bash
npm install
```

### Configure environment variables

In PowerShell, create a local environment file from the example:

```powershell
Copy-Item .env.example .env
```

Set the following values in `.env`:

| Variable | Required | Description |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | Yes | Random secret used by Better Auth |
| `BETTER_AUTH_URL` | Yes | App origin, such as `http://localhost:3000` |
| `MONGODB_URI` | Yes | MongoDB connection string for authentication |
| `GOOGLE_CLIENT_ID` | No | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | No | Google OAuth client secret |

Google sign-in is enabled only when both Google OAuth values are configured. Keep `.env` private and never commit real credentials. **Rotate any MongoDB credential that was previously committed to Git history** before using the project in production.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Project structure

```text
public/
  animals.json       Sample animal listings
  logo.png           Site logo
src/
  app/               App Router pages and API routes
  components/        Shared page sections and UI components
  lib/               Authentication clients and data helpers
```

## Deployment

The project has not been deployed yet. For a production deployment:

1. Deploy to a host that supports Next.js.
2. Configure `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `MONGODB_URI` in the host's environment settings.
3. Configure Google OAuth credentials and authorized redirect URLs if Google sign-in is needed.
4. Open the deployed routes directly to confirm routing and authentication work.
5. Add the public deployment URL here once it is available.
