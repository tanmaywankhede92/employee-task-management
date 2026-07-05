import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { addEmployee, updateEmployee, fetchEmployee, clearSelected } from '../redux/employeeSlice';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import PageHeader from '../../../components/layout/PageHeader';
import PageContent from '../../../components/common/PageContent';
import { FormSkeleton } from '../../../components/common/PageSkeleton';

const EmployeeForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedEmployee, loading, error } = useSelector((state) => state.employees);
  const isEdit = Boolean(id);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (isEdit && id) {
      dispatch(fetchEmployee(id));
    }
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (isEdit && selectedEmployee) {
      reset({
        fullName: selectedEmployee.full_name || '',
        email: selectedEmployee.email || '',
        department: selectedEmployee.department || '',
        designation: selectedEmployee.designation || ''
      });
    }
  }, [selectedEmployee, isEdit, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await dispatch(updateEmployee({ id, ...data })).unwrap();
        toast.success('Employee updated successfully');
      } else {
        await dispatch(addEmployee(data)).unwrap();
        toast.success('Employee added successfully');
      }
      navigate('/admin/employees');
    } catch {
      toast.error(isEdit ? 'Failed to update employee' : 'Failed to add employee');
    }
  };

  const breadcrumbs = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Employees', path: '/admin/employees' },
    { label: isEdit ? 'Edit Employee' : 'Add Employee' }
  ];

  if (isEdit && loading && !selectedEmployee) return <Box sx={{ maxWidth: 720 }}><FormSkeleton /></Box>;

  return (
    <>
      <PageHeader
        title={isEdit ? 'Edit Employee' : 'Add Employee'}
        subtitle={isEdit ? 'Update employee information' : 'Create a new employee account'}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <PageContent>
        {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>}
        <Box sx={{ maxWidth: 720, mx: 'auto' }}>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="Enter full name"
                  {...register('fullName', { required: 'Full name is required' })}
                  error={!!errors.fullName}
                  helperText={errors.fullName?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  placeholder="Enter email address"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                  })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              </Grid>
              {!isEdit && (
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    placeholder="Min. 8 characters"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 8, message: 'Minimum 8 characters' },
                      pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                        message: 'Must contain uppercase, lowercase, and number'
                      }
                    })}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />
                </Grid>
              )}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Department"
                  placeholder="e.g. Engineering"
                  {...register('department')}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Designation"
                  placeholder="e.g. Senior Developer"
                  {...register('designation')}
                />
              </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
              <Button variant="outlined" color="inherit" onClick={() => navigate('/admin/employees')} sx={{ borderRadius: 10, px: 4 }}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={loading} sx={{ borderRadius: 10, px: 4 }}>
                {loading ? <CircularProgress size={20} /> : (isEdit ? 'Update Employee' : 'Add Employee')}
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

export default EmployeeForm;
