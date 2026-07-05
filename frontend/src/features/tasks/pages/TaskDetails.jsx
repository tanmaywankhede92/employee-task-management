import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Alert from '@mui/material/Alert';
import EditIcon from '@mui/icons-material/EditRounded';
import ArrowBackIcon from '@mui/icons-material/ArrowBackRounded';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdfRounded';
import CheckCircleIcon from '@mui/icons-material/CheckCircleRounded';
import CalendarTodayIcon from '@mui/icons-material/CalendarTodayRounded';
import PersonIcon from '@mui/icons-material/PersonRounded';
import { fetchTask, clearSelected, updateTaskStatus } from '../redux/taskSlice';
import { useAuth } from '../../../hooks/useAuth';
import { formatDate, formatDateTime } from '../../../utils/formatters';
import { STATUS_COLORS, PRIORITY_COLORS } from '../../../constants';
import StatusChip from '../../../components/common/StatusChip';
import PriorityChip from '../../../components/common/PriorityChip';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import PageHeader from '../../../components/layout/PageHeader';
import PageContent from '../../../components/common/PageContent';
import { DetailSkeleton } from '../../../components/common/PageSkeleton';
import ConfirmDialog from '../../../components/common/ConfirmDialog';

const TaskDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { selectedTask, loading } = useSelector((state) => state.tasks);
  const [status, setStatus] = useState('');
  const [statusLoading, setStatusLoading] = useState(false);
  const [completeDialog, setCompleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchTask(id));
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedTask) setStatus(selectedTask.status);
  }, [selectedTask]);

  const handleStatusChange = async (newStatus) => {
    setStatusLoading(true);
    try {
      await dispatch(updateTaskStatus({ id, status: newStatus })).unwrap();
      toast.success('Task status updated');
    } catch {
      toast.error('Failed to update status');
    }
    setStatusLoading(false);
    setCompleteDialog(false);
    dispatch(fetchTask(id));
  };

  const basePath = isAdmin ? '/admin/tasks' : '/employee/tasks';

  if (loading || !selectedTask) return <Box><DetailSkeleton /></Box>;

  const task = selectedTask;
  const statusColor = STATUS_COLORS[task.status] || {};
  const priorityColor = PRIORITY_COLORS[task.priority] || {};

  const breadcrumbs = [
    { label: 'Dashboard', path: isAdmin ? '/admin/dashboard' : '/employee/dashboard' },
    { label: 'Tasks', path: basePath },
    { label: task.title }
  ];

  return (
    <Box>
      <PageHeader
        title="Task Details"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      >
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(basePath)} variant="text" color="inherit" sx={{ borderRadius: 10 }}>
          Back
        </Button>
      </PageHeader>

      <PageContent>
        <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827', mb: 1.5, fontSize: '1.375rem' }}>
                    {task.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <StatusChip status={task.status} />
                    <PriorityChip priority={task.priority} />
                  </Box>
                </Box>
                {isAdmin && task.status !== 'completed' && (
                  <Button variant="outlined" startIcon={<EditIcon />} onClick={() => navigate(`${basePath}/${task.id}/edit`)} sx={{ borderRadius: 10 }}>
                    Edit
                  </Button>
                )}
              </Box>

              <Divider sx={{ mb: 3 }} />

              <Typography variant="body1" sx={{ mb: 4, color: '#6B7280', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                {task.description || 'No description provided.'}
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <CalendarTodayIcon sx={{ fontSize: 14, color: '#9CA3AF' }} />
                    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500 }}>Start Date</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{formatDate(task.start_date)}</Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <CalendarTodayIcon sx={{ fontSize: 14, color: '#9CA3AF' }} />
                    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500 }}>Due Date</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{formatDate(task.due_date)}</Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <PersonIcon sx={{ fontSize: 14, color: '#9CA3AF' }} />
                    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500 }}>Assigned To</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{task.assigned_to_name || 'Unassigned'}</Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <PersonIcon sx={{ fontSize: 14, color: '#9CA3AF' }} />
                    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500 }}>Assigned By</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{task.assigned_by_name || 'System'}</Typography>
                </Grid>
              </Grid>

              {task.created_at && (
                <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mt: 4, fontSize: '0.75rem' }}>
                  Created {formatDateTime(task.created_at)}
                  {task.completed_at && ` | Completed ${formatDateTime(task.completed_at)}`}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2.5, color: '#111827' }}>Actions</Typography>

              {task.status !== 'completed' ? (
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Update Status"
                  value={status}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    if (newStatus === 'completed') {
                      setCompleteDialog(true);
                    } else {
                      handleStatusChange(newStatus);
                    }
                  }}
                  disabled={statusLoading}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </TextField>
              ) : (
                <Alert icon={<CheckCircleIcon />} severity="success" sx={{ borderRadius: 2, mb: 2 }}>
                  This task is completed
                </Alert>
              )}

              {task.attachment_url && (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" sx={{ color: '#6B7280', mb: 1, fontWeight: 600, fontSize: '0.8125rem' }}>
                    Attachment
                  </Typography>
                  {/\.(png|jpe?g|gif|webp)$/i.test(task.attachment_url) ? (
                    <Box
                      component="a"
                      href={task.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ display: 'block', borderRadius: 2, overflow: 'hidden', transition: 'opacity 150ms', '&:hover': { opacity: 0.9 } }}
                    >
                      <Box
                        component="img"
                        src={task.attachment_url}
                        alt="Attachment"
                        sx={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 2 }}
                      />
                    </Box>
                  ) : (
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<PictureAsPdfIcon />}
                      href={task.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ borderRadius: 10 }}
                    >
                      View PDF
                    </Button>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={completeDialog}
        title="Mark as Completed"
        message="Are you sure you want to mark this task as completed?"
        confirmLabel="Mark Complete"
        onConfirm={() => handleStatusChange('completed')}
        onCancel={() => setCompleteDialog(false)}
        loading={statusLoading}
        confirmColor="success"
      />
      </PageContent>
    </Box>
  );
};

export default TaskDetails;
