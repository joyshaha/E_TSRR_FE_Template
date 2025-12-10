# Management System

A modern, full-stack management system built with React and Vite. This application provides a comprehensive solution for managing gym operations, including user management, product management, reports, notifications, and settings.

## Features

- 🔐 **Authentication System**

  - User login and registration with Redux state management
  - Protected routes with authentication guards
  - Session management with access and refresh tokens
  - User profile management

- 👥 **User Management**

  - View all users in a data table
  - Add new users with form validation
  - Edit existing user information
  - Delete users with confirmation
  - Search and filter functionality

- 📦 **Product Management**

  - Product listing and management
  - CRUD operations for products

- 📊 **Reports & Analytics**

  - Generate and view various reports
  - Data visualization with Chart.js

- ⚙️ **Settings Management**

  - General settings
  - Security settings
  - Billing configuration

- 🔔 **Notifications**

  - Toast notification system with React Toastify
  - Real-time feedback for user actions

- 🎨 **Modern UI**
  - Responsive design with Tailwind CSS
  - Dark mode support
  - Component-based architecture with Radix UI
  - Shadcn-inspired data tables

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.2
- **Routing**: React Router 7.9.6
- **State Management**: Redux Toolkit 2.11.0 & React Redux 9.2.0
- **HTTP Client**: Axios 1.13.2
- **Styling**: Tailwind CSS 4.1.17
- **UI Components**: Radix UI
- **Charts**: Chart.js 4.5.1 & React Chart.js 2
- **Icons**: Lucide React
- **Notifications**: React Toastify 11.0.5
- **Code Quality**: ESLint

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd gym-management-system
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
management-system/
├── public/                 # Static assets
├── src/
│   ├── app/               # Redux store configuration
│   │   └── store.js      # Redux store setup
│   ├── assets/            # Images and other assets
│   ├── components/        # Reusable UI components
│   │   └── ui/           # UI component library (Shadcn-style)
│   ├── features/          # Redux slices and API logic
│   │   ├── api/          # Base API configuration
│   │   ├── auth/         # Authentication slice and API
│   │   ├── user/         # User management slice and API
│   │   ├── product/      # Product management slice and API
│   │   └── counter/      # Example counter slice
│   ├── hooks/            # Custom React hooks
│   │   └── useAuth.js    # Authentication hook
│   ├── layouts/          # Layout components
│   │   ├── authentication/
│   │   │   ├── PrivateLayout.jsx  # Protected route layout
│   │   │   └── PublicLayout.jsx   # Public route layout
│   │   ├── Layout.jsx    # Main application layout
│   │   ├── Navbar.jsx    # Navigation bar
│   │   └── Sidebar.jsx   # Sidebar navigation
│   ├── lib/              # Utility functions
│   ├── pages/            # Page components
│   │   ├── authentication/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── settings/
│   │   │   ├── General.jsx
│   │   │   ├── Security.jsx
│   │   │   └── Billing.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Users.jsx
│   │   ├── Products.jsx
│   │   ├── Profile.jsx
│   │   ├── Reports.jsx
│   │   ├── Notifications.jsx
│   │   └── NotFound.jsx
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Main application component
│   ├── routes.jsx        # Route configuration
│   └── main.jsx          # Application entry point
├── package.json
└── vite.config.js        # Vite configuration
```

## Authentication Flow

The application uses Redux Toolkit for state management with a custom authentication system:

1. **Redux Store** (`store.js`):

   - Centralized state management with Redux Toolkit
   - Persists authentication state
   - Manages user data and tokens

2. **Authentication API** (`features/auth/authApi.js`):

   - RTK Query for API calls
   - Login, register, and user profile endpoints
   - Automatic token management

3. **Authentication Hook** (`useAuth.js`):

   - Checks for authentication token in localStorage
   - Returns authentication status (null = loading, true = authenticated, false = not authenticated)

4. **Protected Routes** (`PrivateLayout.jsx`):

   - Wraps all private routes
   - Redirects to `/login` if user is not authenticated
   - Shows loading state while checking authentication

5. **Public Routes** (`PublicLayout.jsx`):
   - Wraps public routes (login, register)
   - Redirects to `/` if user is already authenticated

## Routes

### Public Routes

- `/login` - User login page
- `/register` - User registration page

### Protected Routes (Require Authentication)

- `/` - Home/Dashboard
- `/users` - User management (view, add, edit, delete)
- `/users/add` - Add new user
- `/users/edit/:id` - Edit existing user
- `/products` - Product management
- `/profile` - User profile
- `/reports` - Reports and analytics
- `/notifications` - Notifications center
- `/settings/general` - General settings
- `/settings/security` - Security settings
- `/settings/billing` - Billing settings

## Development

### Adding New Pages

1. Create a new component in `src/pages/`
2. Import and add the route in `src/routes.jsx`
3. Add navigation links in `Sidebar.jsx` or `Navbar.jsx` if needed

### Adding New Components

1. Create reusable components in `src/components/`
2. UI components should go in `src/components/ui/`
3. Import and use them in your pages

## Building for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory, ready to be deployed to any static hosting service.

## Environment Variables

The application uses environment variables for API configuration. Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_base_url
```

### API Integration

The application is configured to work with a backend API:

- Base API configuration in `src/features/api/apiSlice.js`
- Uses Axios for HTTP requests
- RTK Query for efficient data fetching and caching
- Automatic token management for authenticated requests

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and not licensed for public use.

## Future Enhancements

- [ ] Backend API integration
- [ ] Database connectivity
- [ ] Payment processing
- [ ] Email notifications
- [ ] Advanced reporting features
- [ ] Mobile app support
- [ ] Multi-gym support
- [ ] Member check-in system
- [ ] Equipment management
- [ ] Class scheduling

---

Built with ❤️ using React and Vite
