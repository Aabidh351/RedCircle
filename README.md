# RedCircle – Blood Donation Platform

**Live Website:** https://redcircle-ashen.vercel.app

## About the Project

RedCircle is a web-based blood donation platform designed to connect blood donors with people in need of blood. It provides an accessible way to find potential donors, manage blood donation requests, and support blood donation initiatives.

The platform aims to simplify the blood donation process by bringing donors, volunteers, and administrators together in one place.

## Key Features

- **User Authentication:** Secure user registration and login using Better Auth.
- **Role-Based Access:** Separate functionalities for donors, volunteers, and administrators.
- **Donor Dashboard:** Manage personal profiles and blood donation requests.
- **Blood Donation Requests:** Create, view, update, and manage donation requests.
- **Donor Search:** Find donors using blood group and location filters.
- **Volunteer System:** Apply to become a volunteer and manage volunteer applications.
- **Admin Dashboard:** Manage users, donation requests, volunteer applications, and platform statistics.
- **Funding System:** Accept and manage funding payments through SSLCommerz.
- **AI Chatbot:** Integrated Google Gemini AI chatbot to assist users.
- **User Profiles:** Manage personal information and donor preferences.
- **Responsive Design:** User-friendly interface for desktop and mobile devices.

## Technologies Used

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Better Auth

### Backend

- Node.js
- Express.js 5
- MongoDB
- Better Auth
- JSON Web Tokens (JWT)
- SSLCommerz Payment Gateway
- Google Gemini AI

### Deployment

- Vercel

## NPM Packages

### Client-Side Dependencies

| Package | Purpose |
|---|---|
| `next` | React framework for building the frontend |
| `react` | Building user interfaces |
| `react-dom` | Rendering React components |
| `better-auth` | Authentication and session management |
| `dotenv` | Environment variable management |
| `sonner` | Toast notifications |

### Client-Side Development Dependencies

| Package | Purpose |
|---|---|
| `typescript` | TypeScript support |
| `tailwindcss` | Utility-first CSS framework |
| `@tailwindcss/turbopack` | Tailwind CSS integration with Turbopack |
| `eslint` | Code quality and linting |
| `eslint-config-next` | Next.js ESLint configuration |
| `@types/node` | Node.js type definitions |
| `@types/react` | React type definitions |
| `@types/react-dom` | React DOM type definitions |

### Server-Side Dependencies

| Package | Purpose |
|---|---|
| `express` | Backend API and routing |
| `mongodb` | MongoDB database connectivity |
| `better-auth` | Authentication and user management |
| `jose` | JWT verification and token handling |
| `cors` | Cross-Origin Resource Sharing |
| `dotenv` | Environment variable management |
| `@google/genai` | Google Gemini AI chatbot integration |
| `sslcommerz-lts` | SSLCommerz payment gateway integration |
| `nodemon` | Automatically restarts the server during development |

## Project Structure

The project is maintained in two separate repositories:

```text
RedCircle/
├── redcircle-client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── redcircle-server/
    ├── src/
    ├── package.json
    └── package-lock.json
```

## Getting Started

### Prerequisites

Before running the project locally, make sure you have installed:

- Node.js
- npm
- Git
- MongoDB database access

### Frontend Installation

Clone the client repository:

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

Navigate to the client directory:

```bash
cd redcircle-client
```

Install the dependencies:

```bash
npm install
```

### Frontend Environment Variables

Create a `.env.local` file in the client project root:

```env
NEXT_PUBLIC_API_URL=YOUR_BACKEND_API_URL
```

Configure any additional authentication environment variables required by your project.

### Run the Frontend

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

## Backend Setup

Clone the server repository separately:

```bash
git clone YOUR_SERVER_REPOSITORY_URL
```

Navigate to the server directory:

```bash
cd redcircle-server
```

Install the dependencies:

```bash
npm install
```

Configure the backend environment variables required by the application, including:

- MongoDB connection URI
- Better Auth secret and URL
- Client application URL
- SSLCommerz credentials
- Google Gemini API key

Start the backend using the project's configured server startup command.

## Available Frontend Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Live Application

**RedCircle:** https://redcircle-ashen.vercel.app

---

## Project Purpose

RedCircle was developed to make blood donation more accessible by connecting donors with people who urgently need blood. Through donor discovery, donation request management, volunteer participation, secure funding, and AI assistance, the platform aims to support a more connected blood donation community.

**RedCircle – Every Drop Connects a Life.**