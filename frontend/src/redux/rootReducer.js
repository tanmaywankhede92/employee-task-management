import authReducer from '../features/auth/redux/authSlice';
import dashboardReducer from '../features/dashboard/redux/dashboardSlice';
import employeeReducer from '../features/employees/redux/employeeSlice';
import taskReducer from '../features/tasks/redux/taskSlice';
import notificationReducer from '../features/notifications/redux/notificationSlice';

const rootReducer = {
  auth: authReducer,
  dashboard: dashboardReducer,
  employees: employeeReducer,
  tasks: taskReducer,
  notifications: notificationReducer
};

export default rootReducer;
