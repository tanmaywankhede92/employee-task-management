import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AuthLayout from '../layouts/AuthLayout';
import AdminLayout from '../layouts/AdminLayout';
import EmployeeLayout from '../layouts/EmployeeLayout';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

import Login from '../features/auth/pages/Login';
import Register from '../features/auth/pages/Register';
import Dashboard from '../pages/Dashboard';
import EmployeeList from '../features/employees/pages/EmployeeList';
import EmployeeForm from '../features/employees/pages/EmployeeForm';
import EmployeeDetails from '../features/employees/pages/EmployeeDetails';
import TaskList from '../features/tasks/pages/TaskList';
import TaskForm from '../features/tasks/pages/TaskForm';
import TaskDetails from '../features/tasks/pages/TaskDetails';
import Reports from '../features/reports/pages/Reports';
import Profile from '../pages/Profile';
import NotFound from '../pages/NotFound';

export const AppRoutes = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const getDashboardPath = () => {
    if (!isAuthenticated || !user) return '/login';
    return user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard';
  };

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to={getDashboardPath()} replace /> : <AuthLayout />}>
        <Route index element={<Login />} />
      </Route>
      <Route path="/register" element={isAuthenticated ? <Navigate to={getDashboardPath()} replace /> : <AuthLayout />}>
        <Route index element={<Register />} />
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/employees" element={<EmployeeList />} />
          <Route path="/admin/employees/add" element={<EmployeeForm />} />
          <Route path="/admin/employees/:id/edit" element={<EmployeeForm />} />
          <Route path="/admin/employees/:id" element={<EmployeeDetails />} />
          <Route path="/admin/tasks" element={<TaskList />} />
          <Route path="/admin/tasks/add" element={<TaskForm />} />
          <Route path="/admin/tasks/:id/edit" element={<TaskForm />} />
          <Route path="/admin/tasks/:id" element={<TaskDetails />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<EmployeeLayout />}>
          <Route path="/employee/dashboard" element={<Dashboard />} />
          <Route path="/employee/tasks" element={<TaskList />} />
          <Route path="/employee/tasks/:id" element={<TaskDetails />} />
          <Route path="/employee/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to={getDashboardPath()} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
