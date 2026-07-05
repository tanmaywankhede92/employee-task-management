import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { addTask, updateTask, fetchTask, clearSelected } from '../redux/taskSlice';
import { fetchEmployees } from '../../employees/redux/employeeSlice';
import { uploadAttachmentApi } from '../../../services/taskService';
import { useAuth } from '../../../hooks/useAuth';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import PageHeader from '../../../components/layout/PageHeader';
import PageContent from '../../../components/common/PageContent';
import { FormSkeleton } from '../../../components/common/PageSkeleton';

const TaskForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAdmin } = useAuth();
  const { selectedTask, loading, error } = useSelector((state) => state.tasks);
  const { items: employees, loading: empLoading } = useSelector((state) => state.employees);
  const isEdit = Boolean(id);
  const [file, setFile] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    dispatch(fetchEmployees({ limit: 100 }));
    if (isEdit && id) {
      dispatch(fetchTask(id));
    }
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (isEdit && selectedTask) {
      reset({
        title: selectedTask.title || '',
        description: selectedTask.description || '',
        priority: selectedTask.priority || 'medium',
        startDate: selectedTask.start_date ? selectedTask.start_date.split('T')[0] : '',
        dueDate: selectedTask.due_date ? selectedTask.due_date.split('T')[0] : '',
        assignedTo: selectedTask.assigned_to || ''
      });
    }
  }, [selectedTask, isEdit, reset]);

  const onSubmit = async (data) => {
    const payload = { ...data, assignedTo: parseInt(data.assignedTo) };
    let taskId;

    try {
      if (isEdit) {
        await dispatch(updateTask({ id, ...payload })).unwrap();
        toast.success('Task updated successfully');
        taskId = id;
      } else {
        const result = await dispatch(addTask(payload)).unwrap();
        toast.success('Task created successfully');
        taskId = result.id;
      }
    } catch {
      toast.error(isEdit ? 'Failed to update task' : 'Failed to create task');
      return;
    }

    if (file) {
      try {
        await uploadAttachmentApi(taskId, file);
        toast.success('Attachment uploaded');
      } catch {
        toast.error('Failed to upload attachment');
      }
    }

    navigate(isAdmin ? '/admin/tasks' : '/employee/tasks');
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      if (selected.size > 5 * 1024 * 1024) {
        toast.error('File size must be under 5MB');
        return;
      }
      if (!['application/pdf', 'image/jpeg', 'image/png'].includes(selected.type)) {
        toast.error('Only PDF, JPG, and PNG files are allowed');
        return;
      }
      setFile(selected);
    }
  };

  const basePath = isAdmin ? '/admin/tasks' : '/employee/tasks';

  const breadcrumbs = [
    { label: 'Dashboard', path: isAdmin ? '/admin/dashboard' : '/employee/dashboard' },
    { label: 'Tasks', path: basePath },
    { label: isEdit ? 'Edit Task' : 'Create Task' }
  ];

  if (isEdit && loading && !selectedTask) return <Box sx={{ maxWidth: 800 }}><FormSkeleton /></Box>;

  return (
    <>
      <PageHeader
        title={isEdit ? 'Edit Task' : 'Create Task'}
        subtitle={isEdit ? 'Update task details' : 'Assign a new task'}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <PageContent>
        {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>}
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Title"
                  placeholder="Enter task title"
                  {...register('title', { required: 'Title is required' })}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Description"
                  placeholder="Enter task description (optional)"
                  {...register('description')}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  select
                  label="Priority"
                  defaultValue="medium"
                  {...register('priority', { required: 'Priority is required' })}
                  error={!!errors.priority}
                  helperText={errors.priority?.message}
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="urgent">Urgent</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Start Date"
                  InputLabelProps={{ shrink: true }}
                  {...register('startDate', { required: 'Start date is required' })}
                  error={!!errors.startDate}
                  helperText={errors.startDate?.message}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Due Date"
                  InputLabelProps={{ shrink: true }}
                  {...register('dueDate', {
                    required: 'Due date is required',
                    validate: (value, formValues) => {
                      if (formValues.startDate && value < formValues.startDate) {
                        return 'Due date cannot be earlier than start date';
                      }
                      return true;
                    }
                  })}
                  error={!!errors.dueDate}
                  helperText={errors.dueDate?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Assigned Employee"
                  {...register('assignedTo', { required: 'Employee is required' })}
                  error={!!errors.assignedTo}
                  helperText={errors.assignedTo?.message}
                  disabled={empLoading}
                >
                  {employees.map((emp) => (
                    <MenuItem key={emp.employee_id || emp.id} value={emp.employee_id || emp.id}>
                      {emp.full_name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    height: 56, width: '100%', justifyContent: 'flex-start',
                    borderRadius: 2.5, borderColor: '#E5E7EB',
                    color: file ? '#111827' : '#9CA3AF',
                    '&:hover': { borderColor: '#2563EB' }
                  }}
                >
                  {file ? file.name : 'Upload Attachment (PDF, JPG, PNG)'}
                  <input type="file" hidden accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
                </Button>
              </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
              <Button variant="outlined" color="inherit" onClick={() => navigate(-1)} sx={{ borderRadius: 10, px: 4 }}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={loading} sx={{ borderRadius: 10, px: 4 }}>
                {loading ? <CircularProgress size={20} /> : (isEdit ? 'Update Task' : 'Create Task')}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
        </Box>
      </PageContent>
    </>
  );
};

export default TaskForm;
