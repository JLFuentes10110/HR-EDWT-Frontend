import { useAuth } from './useAuth';

export function useRole() {
  const { user } = useAuth();
  
  return {
    role: user?.role,
    isImmediateManager: user?.role === 'IMMEDIATE_MANAGER',
    isDepartmentManager: user?.role === 'DEPARTMENT_MANAGER',
    isHR: user?.role === 'HR',
    isManager: ['IMMEDIATE_MANAGER', 'DEPARTMENT_MANAGER'].includes(user?.role),
  };
}
