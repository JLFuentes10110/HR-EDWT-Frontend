export function ProtectedRoute({ children, user, requiredRole = null }) {
  if (!user) {
    return window.location.href = '/login';
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="flex items-center justify-center p-md">
        <div className="card">
          <h2>Access Denied</h2>
          <p>You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return children;
}
