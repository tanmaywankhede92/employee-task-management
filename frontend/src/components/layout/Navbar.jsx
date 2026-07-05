import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import MenuIcon from '@mui/icons-material/MenuRounded';
import NotificationsIcon from '@mui/icons-material/NotificationsRounded';
import LogoutIcon from '@mui/icons-material/LogoutRounded';
import PersonIcon from '@mui/icons-material/PersonRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMoreRounded';
import Chip from '@mui/material/Chip';
import { logout } from '../../features/auth/redux/authSlice';
import { getInitials } from '../../utils/formatters';
import NotificationDrawer from '../../features/notifications/components/NotificationDrawer';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

const Navbar = ({ onMenuClick }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = async () => {
    setAnchorEl(null);
    await dispatch(logout());
    navigate('/login');
  };

  const handleProfile = () => {
    setAnchorEl(null);
    navigate(user?.role === 'admin' ? '/admin/profile' : '/employee/profile');
  };

  const menuOpen = Boolean(anchorEl);
  const firstName = user?.fullName?.split(' ')[0] || 'User';

  return (
    <>
      <AppBar
        position="static"
        color="inherit"
        sx={{
          borderBottom: '1px solid #E5E7EB',
          boxShadow: 'none',
          flexShrink: 0
        }}
      >
        <Toolbar sx={{ minHeight: '64px !important', px: { xs: 2, sm: 3, md: 5, lg: 6 } }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={onMenuClick}
            sx={{ display: { lg: 'none' }, mr: 1, color: '#6B7280' }}
            aria-label="Open menu"
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="body1"
            noWrap
            sx={{ flexGrow: 1, color: '#111827', fontWeight: 500, fontSize: '0.9375rem' }}
          >
            {getGreeting()}, {firstName}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Tooltip title="Notifications" arrow>
              <IconButton
                onClick={() => setNotifOpen(true)}
                sx={{ color: '#6B7280', '&:hover': { bgcolor: '#F3F4F6' } }}
                aria-label={`${unreadCount} unread notifications`}
              >
                <Badge badgeContent={unreadCount} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.625rem', minWidth: 18, height: 18 } }}>
                  <NotificationsIcon sx={{ fontSize: 24 }} />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Account" arrow>
              <IconButton
                onClick={(e) => setAnchorEl(e.currentTarget)}
                sx={{ ml: 0.5, '&:hover': { bgcolor: '#F3F4F6' }, borderRadius: 2, px: 1.5, gap: 1 }}
                aria-label="Account menu"
                aria-controls={menuOpen ? 'account-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={menuOpen ? 'true' : undefined}
              >
                <Avatar
                  sx={{
                    width: 32, height: 32, bgcolor: '#2563EB',
                    fontSize: '0.8125rem', fontWeight: 600
                  }}
                >
                  {user?.fullName ? getInitials(user.fullName) : <PersonIcon sx={{ fontSize: 18 }} />}
                </Avatar>
                <Box sx={{ display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827', lineHeight: 1.2, fontSize: '0.8125rem' }}>
                    {user?.fullName || 'User'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B7280', fontSize: '0.6875rem', lineHeight: 1.2, textTransform: 'capitalize' }}>
                    {user?.role || ''}
                  </Typography>
                </Box>
                <ExpandMoreIcon sx={{ color: '#9CA3AF', fontSize: 18, display: { xs: 'none', sm: 'block' } }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      <Menu
        id="account-menu"
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={() => setAnchorEl(null)}
        onClick={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        slotProps={{
          paper: {
            sx: {
              minWidth: 220, borderRadius: 2.5, mt: 1, p: 0.5,
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04)'
            }
          }
        }}
      >
        <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ width: 40, height: 40, bgcolor: '#2563EB', fontSize: '0.875rem', fontWeight: 600 }}>
            {user?.fullName ? getInitials(user.fullName) : <PersonIcon sx={{ fontSize: 20 }} />}
          </Avatar>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
              {user?.fullName || 'User'}
            </Typography>
            <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
              {user?.email || ''}
            </Typography>
          </Box>
        </Box>
        <Divider sx={{ mx: 1 }} />
        <MenuItem onClick={handleProfile} sx={{ borderRadius: 2, mx: 0.5, py: 1 }}>
          <ListItemIcon><PersonIcon fontSize="small" sx={{ color: '#6B7280' }} /></ListItemIcon>
          <ListItemText><Typography variant="body2" sx={{ fontWeight: 500 }}>My Profile</Typography></ListItemText>
        </MenuItem>
        <Divider sx={{ mx: 1 }} />
        <MenuItem onClick={handleLogout} sx={{ borderRadius: 2, mx: 0.5, py: 1, color: '#EF4444' }}>
          <ListItemIcon><LogoutIcon fontSize="small" sx={{ color: '#EF4444' }} /></ListItemIcon>
          <ListItemText><Typography variant="body2" sx={{ fontWeight: 500 }}>Logout</Typography></ListItemText>
        </MenuItem>
      </Menu>

      <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
};

export default Navbar;
