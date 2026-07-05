const MESSAGES = {
  AUTH: {
    REGISTER_SUCCESS: 'Registration successful',
    LOGIN_SUCCESS: 'Login successful',
    LOGOUT_SUCCESS: 'Logged out successfully',
    LOGOUT_ALL_SUCCESS: 'All sessions logged out successfully',
    TOKEN_REFRESHED: 'Token refreshed successfully',
    INVALID_CREDENTIALS: 'Invalid email or password',
    EMAIL_EXISTS: 'An account with this email already exists',
    UNAUTHORIZED: 'Authentication required',
    FORBIDDEN: 'You do not have permission to perform this action',
    TOKEN_EXPIRED: 'Token has expired',
    INVALID_TOKEN: 'Invalid token',
    USER_NOT_FOUND: 'User not found'
  },
  EMPLOYEE: {
    CREATED: 'Employee added successfully',
    UPDATED: 'Employee updated successfully',
    DELETED: 'Employee deleted successfully',
    NOT_FOUND: 'Employee not found',
    FETCHED: 'Employees fetched successfully',
    FETCHED_ONE: 'Employee details fetched successfully'
  },
  TASK: {
    CREATED: 'Task created successfully',
    UPDATED: 'Task updated successfully',
    DELETED: 'Task deleted successfully',
    NOT_FOUND: 'Task not found',
    FETCHED: 'Tasks fetched successfully',
    FETCHED_ONE: 'Task details fetched successfully',
    COMPLETED_CANNOT_EDIT: 'Completed tasks cannot be edited',
    ATTACHMENT_UPLOADED: 'Attachment uploaded successfully',
    STATUS_UPDATED: 'Task status updated successfully',
    INVALID_DATES: 'Due date cannot be earlier than start date'
  },
  DASHBOARD: {
    FETCHED: 'Dashboard data fetched successfully'
  },
  REPORT: {
    FETCHED: 'Report generated successfully',
    EXPORTED: 'Report exported successfully'
  },
  NOTIFICATION: {
    FETCHED: 'Notifications fetched successfully',
    MARKED_READ: 'Notification marked as read',
    ALL_MARKED_READ: 'All notifications marked as read'
  },
  VALIDATION: {
    PASSWORD_REQUIREMENTS: 'Password must be at least 8 characters with uppercase, lowercase, and a number'
  }
};

module.exports = MESSAGES;
