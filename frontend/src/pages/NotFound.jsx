import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useAuth } from '../hooks/useAuth';

const NotFound = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  const handleGoHome = () => {
    if (!isAuthenticated) navigate('/login');
    else if (isAdmin) navigate('/admin/dashboard');
    else navigate('/employee/dashboard');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', p: 4, bgcolor: '#F8FAFC' }}>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: '6rem', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1 }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mt: 2, mb: 1, fontWeight: 700, color: '#111827' }}>
        Page Not Found
      </Typography>
      <Typography variant="body1" sx={{ color: '#6B7280', mb: 4 }}>
        The page you're looking for doesn't exist or has been moved.
      </Typography>
      <Button variant="contained" size="large" onClick={handleGoHome} sx={{ borderRadius: 12, px: 5, fontWeight: 600 }}>
        Go Home
      </Button>
    </Box>
  );
};

export default NotFound;
