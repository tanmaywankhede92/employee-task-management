import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  const isAdmin = user?.role === 'admin';
  const isEmployee = user?.role === 'employee';

  return { user, isAuthenticated, loading, isAdmin, isEmployee };
};
