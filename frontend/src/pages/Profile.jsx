import { useSelector } from 'react-redux';
import { useAuth } from '../hooks/useAuth';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import CalendarTodayIcon from '@mui/icons-material/CalendarTodayRounded';
import BadgeIcon from '@mui/icons-material/BadgeRounded';
import EmailIcon from '@mui/icons-material/EmailRounded';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHeader from '../components/layout/PageHeader';
import PageContent from '../components/common/PageContent';
import { getInitials, formatDate } from '../utils/formatters';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const { isAdmin } = useAuth();

  if (!user) return null;

  const breadcrumbs = [
    { label: 'Dashboard', path: isAdmin ? '/admin/dashboard' : '/employee/dashboard' },
    { label: 'Profile' }
  ];

  const detailRow = (icon, label, value) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5 }}>
      <Box sx={{ color: '#9CA3AF', display: 'flex' }}>{icon}</Box>
      <Box>
        <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500, display: 'block' }}>{label}</Typography>
        <Typography variant="body2" sx={{ color: '#111827', fontWeight: 500 }}>{value || '-'}</Typography>
      </Box>
    </Box>
  );

  return (
    <Box>
      <PageHeader title="Profile" subtitle="Your account information" breadcrumbs={<Breadcrumbs items={breadcrumbs} />} />

      <PageContent>
        <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ textAlign: 'center' }}>
            <CardContent sx={{ p: 4 }}>
              <Avatar
                sx={{
                  width: 96, height: 96, mx: 'auto', mb: 2,
                  bgcolor: '#2563EB', fontSize: '2rem', fontWeight: 700
                }}
              >
                {getInitials(user.fullName)}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                {user.fullName}
              </Typography>
              <Typography variant="body2" sx={{ color: '#6B7280', mb: 2 }}>
                {user.email}
              </Typography>
              <Chip
                label={isAdmin ? 'Administrator' : 'Employee'}
                size="small"
                sx={{
                  bgcolor: isAdmin ? '#EFF6FF' : '#F3F4F6',
                  color: isAdmin ? '#2563EB' : '#6B7280',
                  fontWeight: 600, borderRadius: 6
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Account Details</Typography>
              <Divider sx={{ mb: 1 }} />
              {detailRow(<EmailIcon fontSize="small" />, 'Email', user.email)}
              <Divider />
              {detailRow(<BadgeIcon fontSize="small" />, 'Role', isAdmin ? 'Administrator' : 'Employee')}
              {user.department && <><Divider />{detailRow(<BadgeIcon fontSize="small" />, 'Department', user.department)}</>}
              {user.designation && <><Divider />{detailRow(<BadgeIcon fontSize="small" />, 'Designation', user.designation)}</>}
              {user.created_at && <><Divider />{detailRow(<CalendarTodayIcon fontSize="small" />, 'Joined', formatDate(user.created_at))}</>}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </PageContent>
    </Box>
  );
};

export default Profile;
