# HR Employee Discipline Web Tool - Frontend

A comprehensive multi-role internal HR web application for managing employee disciplinary documents built with React, Vite, and React Router.

## System Roles

- **Immediate Manager**: Files incident reports and reviews documents from employees
- **Department Manager (Next Level)**: Reviews documents after immediate manager
- **HR**: Issues NTE/NODA, manages trackers, and administers the system

## Project Structure

```
src/
├── assets/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Calendar.jsx
│   │   ├── NotificationPanel.jsx
│   │   ├── StatusBadge.jsx
│   │   └── Toast.jsx
│   ├── forms/            # Form components
│   │   ├── FormField.jsx
│   │   └── FormWizard.jsx
│   ├── layout/           # Layout components
│   │   ├── MainLayout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── TopNav.jsx
│   └── modals/           # Modal components
│       ├── Modal.jsx
│       └── SendToModal.jsx
├── context/
│   └── AuthContext.jsx   # Authentication state management
├── hooks/
│   ├── useAuth.js        # Auth hook
│   └── useRole.js        # Role-based hook
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── ForgotPassword.jsx
│   ├── dashboard/
│   │   ├── Dashboard.jsx
│   │   └── MyProfile.jsx
│   ├── manager/
│   │   ├── DocumentsList.jsx
│   │   ├── FileTimeline.jsx
│   │   └── IncidentReportFiling.jsx
│   └── hr/
│       ├── AWOLTracker.jsx
│       ├── IRTracker.jsx
│       └── NTEFiling.jsx
├── styles/
│   ├── global.css        # Global styles and utilities
│   └── variables.css     # CSS variables and theming
├── utils/
│   ├── constants.js      # App constants and configuration
│   └── helpers.js        # Utility functions
├── App.jsx               # Main app component with routing
├── main.jsx              # Entry point
└── index.css             # Root styles
```

## Features

### Authentication
- Login page with email/username and password
- Forgot password flow with email reset
- Protected routes based on authentication
- Session management with localStorage

### Dashboard
- Role-specific greeting and primary actions
- Monthly calendar widget
- Document status overview
- Quick links for HR (Save/Drafts, Tracker)
- Notifications panel with bell icon

### My Profile
- View user information (name, email, masked password)
- Edit password with validation
- Success toast on save

### Incident Report Filing (Manager)
- 5-step wizard form:
  1. **Subject**: Date, subject, complainant/respondent info, violation type
  2. **Backgrounder**: Narrative, incident date, auto-filled sentence
  3. **Investigation**: Alleged violation with COD/Labor Law reference
  4. **Recommendation**: Recommendation justification
  5. **Annexes**: File upload (JPG/PDF, max 5MB)
- Signature step with clickable area
- Recent files sidebar
- Save as draft functionality

### Documents & Drafts
- Tabbed interface (Documents, Drafts, Trash)
- Table view with columns: Filename, Created, Modified, Status, Actions
- Single, Edit, and Delete actions
- Status badges with color coding

### File Timeline & Tracker
- Two-pane layout:
  - Left: Activity timeline with nodes
  - Right: Files list with details panel
- Update file status and remarks
- Save changes

### NTE Filing (HR)
- 7-step wizard:
  1. **Subject**: Employee info and issuing details
  2. **Offense**: COD violations with categories
  3. **Narration**: Incident narration with dates and deadline calculation
  4. **Annexes**: File attachments with labels
  5. **Preview**: Generated NTE letter preview
  6. **Approval**: HR Head review with Approve/Revert buttons
  7. **Route**: Email routing to manager with CC

### IR Tracker (HR)
- Data table with search, view, download, add buttons
- Columns: CTR#, User, Name, Supervisor, Project, Policy, Contact, Email
- Expandable detail view with 2-page form
- Multi-field form for tracking incident reports

### AWOL Tracker (HR)
- Similar table interface to IR Tracker
- Dense form tracking AWOL notice lifecycle
- Date fields for hired, IR received, NTE, hearing, etc.
- Status management (Open/Closed)
- Remarks section

## Styling System

### Design Tokens
- **Colors**: Primary (#003366), Secondary (#0084d6), Neutrals (gray scale)
- **Typography**: System fonts with defined sizes and weights
- **Spacing**: 8px base unit with consistent scale
- **Border Radius**: Rounded (0.5rem), Extra rounded (1rem), Full (9999px)
- **Shadows**: SM, MD, LG, XL shadows for depth
- **Transitions**: Fast (150ms), Base (200ms), Slow (300ms)

### Component Styles
- All components use CSS Modules for scoping
- Design variables in `variables.css`
- Reusable utilities in `global.css`
- Responsive design patterns built-in

## Installation & Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm lint
```

## Key Dependencies

- **react**: UI library (^19.2.4)
- **react-dom**: DOM rendering (^19.2.4)
- **react-router-dom**: Client-side routing
- **axios**: HTTP client for API calls
- **date-fns**: Date utilities

## API Integration

Currently uses mock data. To integrate with a backend:

1. Update `AuthContext.jsx` login/logout methods
2. Replace mock data in page components with API calls using axios
3. Update endpoints in a `config/api.js` file
4. Add error handling and loading states

### Example API Integration Pattern

```javascript
// config/api.js
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// In components
import { api } from '../config/api';

try {
  const response = await api.get('/incident-reports');
  setReports(response.data);
} catch (error) {
  console.error('Failed to fetch reports:', error);
}
```

## Authentication Flow

1. User lands on app → redirected to `/login`
2. Login form submits → `AuthContext.login()` called
3. Mock backend returns user object with role
4. User stored in context and localStorage
5. Authenticated components render based on role
6. Logout clears user and localStorage

## Role-Based Access Control

Use `useRole()` hook to check permissions:

```javascript
const { isHR, isImmediateManager, isDepartmentManager } = useRole();

if (isHR) {
  // Show HR-only components
}
```

## Form Handling

Multi-step forms use controlled components with state:

```javascript
const [formData, setFormData] = useState({...initial});

const handleInputChange = (field, value) => {
  setFormData(prev => ({ ...prev, [field]: value }));
};

// Form field component
<input 
  value={formData.subject}
  onChange={(e) => handleInputChange('subject', e.target.value)}
/>
```

## File Upload

Supported formats: JPG, JPEG, PDF
Maximum file size: 5MB per file

```javascript
const handleFileUpload = (e) => {
  const files = Array.from(e.target.files);
  const validFiles = files.filter(f => {
    const size = f.size / (1024 * 1024);
    return (f.type === 'image/jpeg' || f.type === 'application/pdf') && size <= 5;
  });
  setUploadedFiles([...uploadedFiles, ...validFiles]);
};
```

## Document Status Badges

- **Draft**: Gray background
- **Submitted**: Blue background
- **Resubmitted**: Yellow background
- **Waiting for Approval**: Red background
- **Approved**: Green background
- **Rejected**: Light red background
- **Complete**: Green background

## Toast Notifications

```javascript
import { Toast } from './components/common/Toast';

const [toastMessage, setToastMessage] = useState('');

// Show toast
setToastMessage('Changes saved successfully!');

// In JSX
{toastMessage && (
  <Toast
    message={toastMessage}
    type="success"
    onClose={() => setToastMessage('')}
  />
)}
```

## Responsive Design

- Desktop: Full layout with sidebars
- Tablet (1024px): Single column, hidden sidebars
- Mobile (640px): Stacked layout, simplified forms

## Development Tips

1. **Component Reusability**: Extract common patterns into `components/common/`
2. **State Management**: Use React Context for global state (user, notifications)
3. **Error Handling**: Wrap API calls in try-catch, show error toasts
4. **Performance**: Use React.memo for expensive components
5. **Accessibility**: Add ARIA labels and semantic HTML

## Testing

Add tests in `__tests__` folders matching component structure:

```javascript
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

test('renders component', () => {
  render(<MyComponent />);
  expect(screen.getByText('expected text')).toBeInTheDocument();
});
```

## Deployment

1. Build: `npm run build`
2. Output: `dist/` folder
3. Deploy to hosting (Vercel, Netlify, etc.)
4. Set `VITE_API_URL` environment variable for backend

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Future Enhancements

- [ ] PDF generation for documents
- [ ] Email sending integration
- [ ] Email notifications
- [ ] Document versioning
- [ ] Advanced search and filters
- [ ] User audit logs
- [ ] Role-based dashboard customization
- [ ] Two-factor authentication
- [ ] Department/team management
- [ ] Reporting and analytics

## License

Internal use only - Innodata

## Support

For issues or questions, contact the HR Technology team.
