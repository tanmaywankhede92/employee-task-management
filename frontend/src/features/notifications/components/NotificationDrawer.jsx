import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import CloseIcon from '@mui/icons-material/CloseRounded';
import TaskAltIcon from '@mui/icons-material/TaskAltRounded';
import AssignmentIcon from '@mui/icons-material/AssignmentRounded';
import WarningIcon from '@mui/icons-material/WarningRounded';
import InfoIcon from '@mui/icons-material/InfoRounded';
import InboxIcon from '@mui/icons-material/InboxRounded';
import { fetchNotifications, markNotificationRead, markAllNotificationsRead } from '../redux/notificationSlice';
import { formatDateTime } from '../../../utils/formatters';

const typeConfig = {
  task_assigned: { icon: <AssignmentIcon fontSize="small" />, color: '#2563EB', bg: '#EFF6FF' },
  task_completed: { icon: <TaskAltIcon fontSize="small" />, color: '#22C55E', bg: '#F0FDF4' },
  due_tomorrow: { icon: <WarningIcon fontSize="small" />, color: '#F59E0B', bg: '#FFFBEB' },
  overdue: { icon: <WarningIcon fontSize="small" />, color: '#EF4444', bg: '#FEF2F2' },
  info: { icon: <InfoIcon fontSize="small" />, color: '#6B7280', bg: '#F8FAFC' }
};

const NotificationDrawer = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const { items, unreadCount } = useSelector((state) => state.notifications);

  useEffect(() => {
    if (open) {
      dispatch(fetchNotifications());
    }
  }, [dispatch, open]);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(fetchNotifications());
    }, 60000);
    return () => clearInterval(interval);
  }, [dispatch]);

  const handleMarkRead = (id) => {
    dispatch(markNotificationRead(id));
  };

  const handleMarkAllRead = () => {
    dispatch(markAllNotificationsRead());
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 400, maxWidth: '100%', borderRadius: 0 } }}
    >
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>Notifications</Typography>
          <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500 }}>
            {unreadCount} unread
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {unreadCount > 0 && (
            <Button size="small" onClick={handleMarkAllRead} sx={{ borderRadius: 8, fontWeight: 600 }}>
              Mark all read
            </Button>
          )}
          <IconButton size="small" onClick={onClose} sx={{ color: '#9CA3AF' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>
      <Divider />
      <Box sx={{ flex: 1, overflow: 'auto', p: 1 }}>
        {items.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <InboxIcon sx={{ fontSize: 48, color: '#D1D5DB', mb: 1.5 }} />
            <Typography variant="body2" sx={{ color: '#9CA3AF' }}>No notifications yet</Typography>
          </Box>
        ) : (
          items.map((notif) => {
            const config = typeConfig[notif.type] || typeConfig.info;
            return (
              <Box
                key={notif.id}
                sx={{
                  display: 'flex', gap: 1.5, p: 1.5, borderRadius: 2,
                  mb: 0.5, cursor: 'pointer',
                  bgcolor: notif.is_read ? 'transparent' : '#F9FAFB',
                  transition: 'background-color 150ms ease',
                  '&:hover': { bgcolor: '#F3F4F6' },
                  opacity: notif.is_read ? 0.7 : 1
                }}
                onClick={() => { if (!notif.is_read) handleMarkRead(notif.id); }}
              >
                <Box sx={{
                  width: 36, height: 36, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  bgcolor: config.bg, color: config.color, flexShrink: 0
                }}>
                  {config.icon}
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: notif.is_read ? 400 : 600, color: '#111827' }} noWrap>
                    {notif.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B7280', display: 'block', mt: 0.25, lineHeight: 1.4 }}>
                    {notif.message}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#9CA3AF', mt: 0.5, display: 'block', fontSize: '0.6875rem' }}>
                    {formatDateTime(notif.created_at)}
                  </Typography>
                </Box>
                {!notif.is_read && (
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#2563EB', flexShrink: 0, mt: 1 }} />
                )}
              </Box>
            );
          })
        )}
      </Box>
    </Drawer>
  );
};

export default NotificationDrawer;
