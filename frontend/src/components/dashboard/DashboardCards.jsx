import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PeopleIcon from '@mui/icons-material/PeopleRounded';
import TaskIcon from '@mui/icons-material/AssignmentRounded';
import CheckCircleIcon from '@mui/icons-material/CheckCircleRounded';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmptyRounded';
import WarningIcon from '@mui/icons-material/WarningRounded';

const adminCards = (stats) => [
  { label: 'Total Employees', value: stats?.totalEmployees || 0, icon: <PeopleIcon />, color: '#2563EB', bg: '#EFF6FF' },
  { label: 'Total Tasks', value: stats?.totalTasks || 0, icon: <TaskIcon />, color: '#7C3AED', bg: '#F5F3FF' },
  { label: 'Completed', value: stats?.completedTasks || 0, icon: <CheckCircleIcon />, color: '#22C55E', bg: '#F0FDF4' },
  { label: 'Pending', value: stats?.pendingTasks || 0, icon: <HourglassEmptyIcon />, color: '#F59E0B', bg: '#FFFBEB' },
  { label: 'Overdue', value: stats?.overdueTasks || 0, icon: <WarningIcon />, color: '#EF4444', bg: '#FEF2F2' }
];

const employeeCards = (stats) => [
  { label: 'Assigned Tasks', value: stats?.assignedTasks || 0, icon: <TaskIcon />, color: '#2563EB', bg: '#EFF6FF' },
  { label: 'Pending', value: stats?.pendingTasks || 0, icon: <HourglassEmptyIcon />, color: '#F59E0B', bg: '#FFFBEB' },
  { label: 'Completed', value: stats?.completedTasks || 0, icon: <CheckCircleIcon />, color: '#22C55E', bg: '#F0FDF4' },
  { label: 'Overdue', value: stats?.overdueTasks || 0, icon: <WarningIcon />, color: '#EF4444', bg: '#FEF2F2' }
];

const DashboardCards = ({ stats, isAdmin }) => {
  const cards = isAdmin ? adminCards(stats) : employeeCards(stats);

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={isAdmin ? 12 / 5 : 3} key={card.label}>
          <Card
            sx={{
              height: '100%',
              transition: 'transform 150ms ease, box-shadow 200ms ease',
              '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.08)' }
            }}
          >
            <CardContent sx={{ p: 4.5, '&:last-child': { pb: 4.5 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box
                  sx={{
                    width: 48, height: 48, borderRadius: 2.5,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    bgcolor: card.bg, color: card.color,
                    transition: 'transform 150ms ease',
                    '&:hover': { transform: 'scale(1.05)' }
                  }}
                >
                  {card.icon}
                </Box>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827', mb: 0.25, fontSize: '2rem', letterSpacing: '-0.02em' }}>
                {card.value}
              </Typography>
              <Typography variant="body1" sx={{ color: '#9CA3AF', fontWeight: 500, fontSize: '0.9375rem' }}>
                {card.label}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default DashboardCards;
