import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import DashboardIcon from '@mui/icons-material/GridViewRounded';
import PeopleIcon from '@mui/icons-material/PeopleRounded';
import TaskIcon from '@mui/icons-material/AssignmentRounded';
import AssessmentIcon from '@mui/icons-material/BarChartRounded';
import PersonIcon from '@mui/icons-material/PersonRounded';
import LogoutIcon from '@mui/icons-material/LogoutRounded';
import { logout } from '../../features/auth/redux/authSlice';

const adminMenuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
  { text: 'Employees', icon: <PeopleIcon />, path: '/admin/employees' },
  { text: 'Tasks', icon: <TaskIcon />, path: '/admin/tasks' },
  { text: 'Reports', icon: <AssessmentIcon />, path: '/admin/reports' },
  { text: 'Profile', icon: <PersonIcon />, path: '/admin/profile' }
];

const employeeMenuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/employee/dashboard' },
  { text: 'My Tasks', icon: <TaskIcon />, path: '/employee/tasks' },
  { text: 'Profile', icon: <PersonIcon />, path: '/employee/profile' }
];

const Sidebar = ({ drawerWidth, mobileOpen, onClose, role }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const menuItems = role === 'admin' ? adminMenuItems : employeeMenuItems;

  const isActive = (path) => location.pathname.startsWith(path);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#FFFFFF' }}>
      <Box sx={{ p: 2.5, pb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 38, height: 38, borderRadius: 2.5,
            background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(37,99,235,0.3)'
          }}
        >
          <TaskIcon sx={{ color: '#fff', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.125rem', lineHeight: 1.2 }}>
            TaskFlow
          </Typography>
          <Typography variant="caption" sx={{ color: '#9CA3AF', fontSize: '0.6875rem' }}>
            Task Management
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: 2, mb: 1 }}>
        <Typography variant="caption" sx={{ color: '#9CA3AF', fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', px: 1 }}>
          {role === 'admin' ? 'Administration' : 'Menu'}
        </Typography>
      </Box>

      <List sx={{ flex: 1, px: 1.5, py: 0 }}>
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => { navigate(item.path); if (onClose) onClose(); }}
                sx={{
                  borderRadius: 2.5,
                  py: 1.2,
                  position: 'relative',
                  bgcolor: active ? '#EFF6FF' : 'transparent',
                  color: active ? '#2563EB' : '#6B7280',
                  '&:hover': {
                    bgcolor: active ? '#DBEAFE' : '#F3F4F6',
                    color: active ? '#2563EB' : '#374151',
                    '& .MuiListItemIcon-root': { color: active ? '#2563EB' : '#374151' }
                  },
                  transition: 'all 150ms ease'
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: active ? '#2563EB' : '#9CA3AF',
                    transition: 'color 150ms ease',
                    '& .MuiSvgIcon-root': { fontSize: 22 }
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: active ? 600 : 500,
                    letterSpacing: '-0.01em'
                  }}
                />
                {active && (
                  <Box
                    sx={{
                      position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                      width: 3, height: 24, bgcolor: '#2563EB', borderRadius: '0 4px 4px 0'
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 2, borderTop: '1px solid #E5E7EB' }}>
        <Button
          fullWidth
          variant="text"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            justifyContent: 'flex-start',
            color: '#EF4444',
            borderRadius: 2.5,
            py: 1.2,
            px: 1.5,
            fontWeight: 500,
            fontSize: '0.875rem',
            textTransform: 'none',
            '&:hover': { bgcolor: '#FEF2F2' }
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid #E5E7EB' }
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
