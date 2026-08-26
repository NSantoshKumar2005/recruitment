# Recruitment Management System

A modern, responsive web application built with **React**, **Vite**, and **Redux Toolkit** that simplifies the recruitment and job hunting process. Users can explore jobs, filter and sort opportunities, save bookmarks, and registered recruiters/admins can manage job postings with full CRUD capabilities.

---

## 🚀 Features

### 🔍 Job Discovery & Exploration
- **Browse Jobs**: View all active job postings with clean, informative cards.
- **Real-Time Search**: Search jobs instantly by title.
- **Multi-criteria Filtering**:
  - **Job Type**: Full-Time, Part-Time, Internship, Remote.
  - **Location**: Bangalore, Hyderabad, Chennai, Pune, Mumbai, Remote.
- **Salary Sorting**: Sort listings by salary (High to Low / Low to High).
- **Detailed Job View**: Inspect comprehensive job requirements, required skill badges, experience, qualifications, and company details.

### 📌 Bookmarking & Saved Jobs
- **Save Jobs**: Bookmark interesting jobs with Redux state management.
- **Local Storage Persistence**: Saved jobs persist across browser sessions.
- **Manage Saved Jobs**: View and remove saved listings from a dedicated Saved Jobs dashboard.

### 🛡️ Authentication & Protected Routes
- **User Registration & Login**: Account creation and authentication.
- **Protected Actions**: Adding and editing job postings are restricted to authenticated users.
- **Session Handling**: Persistent user login state via `localStorage`.

### 💼 Job Management (CRUD)
- **Post Jobs**: Recruiters can post new vacancies with custom criteria, salary, and required skills.
- **Edit Jobs**: Update existing job details and requirements.
- **Delete Jobs**: Remove closed or outdated job listings.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & [React-Redux](https://react-redux.js.org/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Styling**: Modern Custom CSS
- **Backend / Mock API**: REST API (or JSON Server with `db.json`)

---

## 📁 Project Structure

```text
recruitment/
├── public/                 # Static assets
├── src/
│   ├── app/                # Redux store configuration
│   │   └── store.js
│   ├── assets/             # Images and media assets
│   ├── components/         # Reusable UI components
│   │   ├── JobCard.jsx     # Individual job card item
│   │   └── Navbar.jsx      # Navigation bar
│   ├── features/           # Redux slices
│   │   └── savedJobsSlice.js
│   ├── pages/              # Route pages
│   │   ├── Home.jsx        # Landing page
│   │   ├── Jobs.jsx        # Jobs list with search & filters
│   │   ├── JobDetails.jsx  # Detailed job information
│   │   ├── AddJob.jsx      # Post a new job
│   │   ├── EditJob.jsx     # Update an existing job
│   │   ├── SavedJobs.jsx   # Bookmarked jobs
│   │   ├── Login.jsx       # User sign in
│   │   ├── Register.jsx    # User registration
│   │   └── Logout.jsx      # Sign out handler
│   ├── routes/             # App routing & route guards
│   │   ├── AppRoutes.jsx   # Route definitions
│   │   └── ProtectedRoute.jsx # Authentication guard
│   ├── services/           # API service configuration (Axios)
│   │   └── api.js
│   ├── App.jsx             # Main Application Component
│   ├── App.css             # Component-level styles
│   ├── index.css           # Global design system & styles
│   └── main.jsx            # Application entry point
├── db.json                 # Mock database (JSON Server)
├── package.json            # Project dependencies & scripts
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

---

## ⚙️ Getting Started

Follow these steps to run the project locally on your machine.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Clone the Repository
```bash
git clone https://github.com/<your-username>/recruitment.git
cd recruitment
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Backend API (Optional)
The project connects by default to the deployed backend API configured in `src/services/api.js`.

If running locally with `json-server`:
```bash
npx json-server --watch db.json --port 5000
```
Update `src/services/api.js` baseURL to `http://localhost:5000` if using a local server.

### 5. Run the Development Server
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Bundles and optimizes the app for production in the `dist/` directory |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a pull request.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
