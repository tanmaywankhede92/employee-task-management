USE employee_task_management;

INSERT INTO users (full_name, email, password, role) VALUES
('Admin User', 'admin@example.com', '$2b$12$LJ3m4ys3Lk0TSwHnbfOMiOXPm1Qlq5Gz0Yq0v5Kj0Vp0Yn0q0v5K', 'admin')
ON DUPLICATE KEY UPDATE full_name = full_name;

INSERT INTO employees (user_id, department, designation) VALUES
(1, 'Management', 'System Administrator')
ON DUPLICATE KEY UPDATE department = department;
