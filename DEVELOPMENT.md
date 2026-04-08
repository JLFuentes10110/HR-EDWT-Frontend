# HR EDWT Frontend - Setup & Development Guide

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Navigate to project directory
cd HR-EDWT-Frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Default Demo Credentials

**Login Page** (for testing):
- Email: `demo@innodata.com`
- Password: `password` (any value works in demo mode)

Note: The application currently uses mock authentication. Update `src/context/AuthContext.jsx` to integrate with your backend API.

## Development Workflow

### Running the App

```bash
# Development mode with hot reload
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm eslint .
```

### Project File Structure

- **src/pages/**: Page components for each route
- **src/components/**: Reusable UI components organized by type
- **src/context/**: Global state management (Auth)
- **src/hooks/**: Custom React hooks
- **src/utils/**: Helper functions and constants
- **src/styles/**: Global CSS with design tokens

### Creating New Pages

1. Create a new file in `src/pages/{section}/ComponentName.jsx`
2. Create a corresponding CSS module: `ComponentName.module.css`
3. Import and add route in `src/App.jsx`

Example:

```javascript
// src/pages/manager/MyNewPage.jsx
import { MainLayout } from '../../components/layout/MainLayout';
import styles from './MyNewPage.module.css';

export function MyNewPage() {
  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>My New Page</h1>
      </div>
    </MainLayout>
  );
}
```

### Creating New Components

1. Create component file: `src/components/category/ComponentName.jsx`
2. Create styles: `src/components/category/ComponentName.module.css`
3. Export from component file

Example:

```javascript
// src/components/common/MyButton.jsx
import styles from './MyButton.module.css';

export function MyButton({ children, onClick, type = 'primary' }) {
  return (
    <button className={`${styles.button} ${styles[type]}`} onClick={onClick}>
      {children}
    </button>
  );
}
```

## Routing

Routes are defined in `src/App.jsx`. The app uses React Router v6:

```javascript
<Route path="/new-page" element={<ProtectedRoute><NewPage /></ProtectedRoute>} />
```

- Protected routes require authentication
- Auth routes redirect authenticated users to dashboard
- Unauthenticated users are redirected to login

## State Management

### Authentication
```javascript
import { useAuth } from './hooks/useAuth';

const { user, login, logout, loading } = useAuth();
```

### Role Checking
```javascript
import { useRole } from './hooks/useRole';

const { isHR, isImmediateManager, isDepartmentManager } = useRole();
```

## Styling

### Design System Variables

Edit `src/styles/variables.css` to customize:
- Colors (primary, secondary, neutrals, status)
- Typography (font sizes, weights, line heights)
- Spacing scale
- Border radius
- Shadows
- Transitions
- Z-index values

### Using CSS Modules

```css
/* ComponentName.module.css */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-lg);
}

.button {
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
}
```

### Global Utilities

Reusable utility classes from `src/styles/global.css`:
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`
- `.card`, `.badge`, `.badge-success`, `.badge-danger`
- `.flex`, `.flex-col`, `.gap-md`, `.items-center`, `.justify-between`
- `.text-gray-600`, `.text-primary`, `.text-success`
- `.mt-md`, `.mb-md`, `.p-md`, `.py-md`, `.px-md`

## Form Handling

### Controlled Components

```javascript
const [formData, setFormData] = useState({ name: '', email: '' });

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};

<input name="name" value={formData.name} onChange={handleChange} />
```

### FormField Component

```javascript
import { FormField } from './components/forms/FormField';

<FormField label="Name" error={errors.name} required>
  <input type="text" {...fieldProps} />
</FormField>
```

### Multi-Step Forms

```javascript
import { FormWizard } from './components/forms/FormWizard';

const STEPS = ['Step1', 'Step2', 'Step3'];
const [currentStep, setCurrentStep] = useState(0);

<FormWizard 
  steps={STEPS} 
  currentStep={currentStep}
  onNext={() => setCurrentStep(currentStep + 1)}
  onPrev={() => setCurrentStep(currentStep - 1)}
/>
```

## Modals & Notifications

### Toast
```javascript
<Toast 
  message="Success!" 
  type="success" 
  duration={3000}
  onClose={() => {}}
/>
```

### Modal
```javascript
<Modal title="Confirm Action" onClose={handleClose}>
  <p>Are you sure?</p>
  <button onClick={handleConfirm}>Yes</button>
</Modal>
```

### SendToModal
```javascript
<SendToModal 
  onSend={({ recipients, note }) => console.log(recipients, note)}
  onClose={handleClose}
/>
```

## API Integration

### Adding Axios

Already installed. Create API service:

```javascript
// src/services/api.js
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const incidentReports = {
  getAll: () => api.get('/incident-reports'),
  getById: (id) => api.get(`/incident-reports/${id}`),
  create: (data) => api.post('/incident-reports', data),
  update: (id, data) => api.put(`/incident-reports/${id}`, data),
  delete: (id) => api.delete(`/incident-reports/${id}`),
};
```

### Using in Components

```javascript
import { useEffect, useState } from 'react';
import { incidentReports } from '../services/api';

export function MyComponent() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    incidentReports.getAll()
      .then(res => setReports(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return <div>{/* render reports */}</div>;
}
```

## Environment Variables

Create `.env` file in project root:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=HR EDWT
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Testing

Add Jest/Vitest configuration for unit tests:

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

Write tests:
```javascript
// ComponentName.test.jsx
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

test('renders component', () => {
  render(<MyComponent />);
  expect(screen.getByRole('heading')).toBeInTheDocument();
});
```

## Performance Optimization

### Code Splitting
```javascript
import { lazy, Suspense } from 'react';

const MyComponent = lazy(() => import('./MyComponent'));

<Suspense fallback={<div>Loading...</div>}>
  <MyComponent />
</Suspense>
```

### Memoization
```javascript
import { memo } from 'react';

export const MyComponent = memo(({ data }) => {
  return <div>{data}</div>;
});
```

## Debugging

### Browser DevTools
- Open DevTools (F12)
- Check Console for errors
- Use React DevTools extension to inspect component tree

### Debug Logging
```javascript
// Enable verbose logging in development
if (import.meta.env.DEV) {
  console.log('Debug:', data);
}
```

## Build & Deployment

### Production Build
```bash
npm run build
```

Creates optimized `dist/` folder.

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 5174
```

### Module Not Found
- Clear node_modules: `rm -rf node_modules && npm install`
- Check import paths are correct
- Ensure files exist

### Styling Issues
- Check CSS Module class names match
- Verify CSS import statements
- Clear browser cache (Ctrl+Shift+Delete)

### Authentication Issues
- Check browser localStorage for user data
- Verify token in DevTools Network tab
- Check console for API errors

## Code Style

### ESLint Configuration
Already configured. Run linter:
```bash
npm run lint
```

### Component Naming
- PascalCase for components: `MyComponent.jsx`
- Kebab-case for CSS modules: `my-component.module.css`
- camelCase for functions and variables

### Folder Organization
```
feature/
├── ComponentName.jsx       # Main component
├── ComponentName.module.css # Styles
└── index.js               # Export (optional)
```

## Common Tasks

### Add New Document Status Badge
1. Update `src/utils/constants.js` - Add to `STATUS_COLORS`
2. Use `<StatusBadge status="New Status" />` in component

### Add New Role
1. Update `ROLES` in `src/utils/constants.js`
2. Update `AuthContext.jsx` to include new role
3. Update `useRole()` hook with new role check

### Add New Form Field Type
1. Create in `src/components/forms/`
2. Follow `FormField` component pattern
3. Add styling in module CSS

## Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [Axios Documentation](https://axios-http.com)

## Contact

For questions or issues, reach out to the development team.
