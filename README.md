# AgendApp (Frontend)

![Build Status](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)
![Version](https://img.shields.io/badge/version-0.1.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square)

## What the project does

AgendApp is a React-based personal agenda and task manager UI for managing daily activities, tracking schedules, and maintaining user account settings. It integrates with a backend API (default `http://localhost:4000`) to support authentication, user profile updates, task CRUD, and password recovery flows.

## Why this project is useful

- User authentication (login/register/logout)
- Task lifecycle: create, update, complete/reopen, delete, and bulk clear
- Profile controls: edit user info, change password, deactivate/reactivate account
- Recovery flow: forgot password email + 4-digit code + password reset
- Responsive UI with Bootstrap + accessibility keyboard support
- Local storage persistence for session state (`userId`, `username`, `token`)

## Project structure

- `src/App.js`: main router and landing view
- `src/components/Formlogin.js`: login form + account activation checks
- `src/components/RegisterForm.js`: new user registration
- `src/pages/Diary.js`: authenticated dashboard with task panel + menu actions
- `src/components/TaskArea.js`: task creation/editing/list-management
- `src/components/ChangePasswordForm.js`: password change
- `src/components/FormUpdateUser.js`: user profile update
- `src/components/FormSendEmail.js`, `src/components/FormRecoveryPassword.js`: forgot password flow
- `src/components/ClockDate.js`: date/time display
- `src/pages/styles/Diary.css`: layout styles

## Getting started

### Prerequisites

- Node.js >= 18
- npm >= 10
- Backend API running (e.g. `http://localhost:4000`)

### Install

```bash
npm install
```

### Set backend URL (optional)

Create `.env` at the project root with:

```env
REACT_APP_BASE_URL=http://localhost:4000
```

If not set, the app uses `http://192.168.10.16:4000` as fallback.

### Run locally

```bash
npm start
```

Open `http://localhost:3000`.

### Build for production

```bash
npm run build
```

## Usage example

1. Go to `/`
2. Register a new user or log in with existing credentials
3. Start adding tasks with a description, start and end date/time
4. Edit, complete/reopen, delete tasks from the list
5. Open dropdown menu on dashboard to update profile, change password, clear tasks, or logout

## API contract (summary)

The frontend expects the following routes in the backend:

- `POST /api/users/login`
- `POST /api/users` (register)
- `PATCH /api/users/:id` (update profile / deactivate / change password)
- `GET /api/users/logout`
- `POST /api/users/check-active`, `PATCH /api/users/activate/:email`
- `POST /api/users/check-email`, `POST /api/users/send-recovery-code`, `PATCH /api/users/resetkey/:email`
- `GET /api/act-user/:userId` (get tasks)
- `POST /api/activities`, `PATCH /api/activities/:id`, `DELETE /api/activities/:id`, `DELETE /api/activities/clear/:userId`

## Environment variables

- `REACT_APP_BASE_URL`: Backend API base URL. Default: `http://192.168.10.16:4000`.

## Tests

```bash
npm test
```

## Where to get help

- Documentation: [Create React App docs](https://create-react-app.dev/docs)
- Issues: use repository Issues tracker
- Contact maintainer: project owner

## Who maintains and contributes

- Maintainer: Project owner (local repository developer)
- Contributions:
  - Fork the repo
  - Create a feature branch
  - Add relevant tests
  - Open a pull request

See `CONTRIBUTING.md` (if available) or your team workflow in project docs.

## Notes

- Do not commit secrets.
- This README avoids in-depth API docs and long troubleshooting details per project guidelines.

