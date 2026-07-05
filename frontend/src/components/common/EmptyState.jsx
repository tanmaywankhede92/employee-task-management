import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import InboxIcon from '@mui/icons-material/Inbox';

const EmptyState = ({ title = 'No data found', description, actionLabel, onAction, icon }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 8, px: 3 }}>
      <Box sx={{ mb: 2, color: '#D1D5DB' }}>
        {icon || <InboxIcon sx={{ fontSize: 56 }} />}
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 400, mx: 'auto' }}>
          {description}
        </Typography>
      )}
      {actionLabel && (
        <Button variant="contained" onClick={onAction} sx={{ borderRadius: 10 }}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

export default EmptyState;
