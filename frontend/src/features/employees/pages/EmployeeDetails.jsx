import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ArrowBackIcon from '@mui/icons-material/ArrowBackRounded';
import EditIcon from '@mui/icons-material/EditRounded';
import EmailIcon from '@mui/icons-material/EmailRounded';
import BadgeIcon from '@mui/icons-material/BadgeRounded';
import CalendarTodayIcon from '@mui/icons-material/CalendarTodayRounded';
import PageHeader from '../../../components/layout/PageHeader';
import PageContent from '../../../components/common/PageContent';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import { DetailSkeleton } from '../../../components/common/PageSkeleton';
import { fetchEmployee, clearSelected } from '../redux/employeeSlice';
import { getInitials, formatDate } from '../../../utils/formatters';

const EmployeeDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedEmployee: emp, loading } = useSelector((state) => state.employees);

  useEffect(() => {
    dispatch(fetchEmployee(id));
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id]);

  if (loading || !emp) return <Box><DetailSkeleton /></Box>;

  const breadcrumbs = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Employees', path: '/admin/employees' },
    { label: emp.full_name }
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
      <PageHeader
        title="Employee Details"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      >
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/admin/employees')} variant="text" color="inherit" sx={{ borderRadius: 10 }}>
            Back
          </Button>
          <Button variant="outlined" startIcon={<EditIcon />} onClick={() => navigate(`/admin/employees/${id}/edit`)} sx={{ borderRadius: 10 }}>
            Edit
          </Button>
        </Box>
      </PageHeader>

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
                {getInitials(emp.full_name)}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>{emp.full_name}</Typography>
              <Typography variant="body2" sx={{ color: '#6B7280', mb: 2 }}>{emp.email}</Typography>
              <Chip
                label={emp.is_active ? 'Active' : 'Inactive'}
                size="small"
                sx={{
                  bgcolor: emp.is_active ? '#D1FAE5' : '#F3F4F6',
                  color: emp.is_active ? '#065F46' : '#6B7280',
                  fontWeight: 600, borderRadius: 6
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#111827' }}>Employee Information</Typography>
              <Divider sx={{ mb: 1 }} />
              {detailRow(<EmailIcon fontSize="small" />, 'Email', emp.email)}
              <Divider />
              {detailRow(<BadgeIcon fontSize="small" />, 'Department', emp.department)}
              <Divider />
              {detailRow(<BadgeIcon fontSize="small" />, 'Designation', emp.designation)}
              {emp.created_at && <><Divider />{detailRow(<CalendarTodayIcon fontSize="small" />, 'Joined', formatDate(emp.created_at))}</>}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </PageContent>
    </Box>
  );
};

export default EmployeeDetails;
