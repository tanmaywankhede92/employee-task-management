import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { useAuth } from '../../hooks/useAuth';
import { formatDate } from '../../utils/formatters';
import { STATUS_COLORS } from '../../constants';

const RecentTasks = ({ tasks, title = 'Recent Tasks' }) => {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const basePath = isAdmin ? '/admin/tasks' : '/employee/tasks';

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3.5, '&:last-child': { pb: 3.5 } }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2.5, color: '#111827' }}>{title}</Typography>
        {(!tasks || tasks.length === 0) ? (
          <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No tasks yet</Typography>
        ) : (
          tasks.slice(0, 5).map((task) => {
            const sc = STATUS_COLORS[task.status] || {};
            return (
              <Box
                key={task.id}
                sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  py: 1.5, borderBottom: '1px solid', borderColor: '#E5E7EB',
                  cursor: 'pointer', transition: 'opacity 150ms',
                  '&:hover': { opacity: 0.75 },
                  '&:last-child': { borderBottom: 'none' }
                }}
                onClick={() => navigate(`${basePath}/${task.id}`)}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500, color: '#111827' }} noWrap>{task.title}</Typography>
                  <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                    {task.assigned_to_name || 'Unassigned'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 2, flexShrink: 0 }}>
                  <Chip
                    label={task.status.replace('_', ' ')}
                    size="small"
                    sx={{ bgcolor: sc.bg, color: sc.color, fontWeight: 600, fontSize: '0.6875rem', borderRadius: 6 }}
                  />
                  {task.due_date && (
                    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {formatDate(task.due_date)}
                    </Typography>
                  )}
                </Box>
              </Box>
            );
          })
        )}
      </CardContent>
    </Card>
  );
};

export default RecentTasks;
