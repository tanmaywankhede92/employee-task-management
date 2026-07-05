import { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { register as registerUser, clearError } from '../redux/authSlice';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, textAlign: 'center', color: '#111827', fontSize: '1.375rem' }}>
        Create Account
      </Typography>
      <Typography variant="body2" sx={{ color: '#6B7280', mb: 3.5, textAlign: 'center' }}>
        Register for a new account
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{typeof error === 'string' ? error : error.message}</Alert>}

      <TextField
        fullWidth
        label="Full Name"
        placeholder="Enter your full name"
        {...register('fullName', { required: 'Full name is required' })}
        error={!!errors.fullName}
        helperText={errors.fullName?.message}
        sx={{ mb: 2.5 }}
      />

      <TextField
        fullWidth
        label="Email"
        placeholder="Enter your email"
        {...register('email', {
          required: 'Email is required',
          pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
        })}
        error={!!errors.email}
        helperText={errors.email?.message}
        sx={{ mb: 2.5 }}
      />

      <TextField
        fullWidth
        label="Password"
        type={showPassword ? 'text' : 'password'}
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
        sx={{ mb: 2.5 }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </IconButton>
            </InputAdornment>
          )
        }}
      />

      <TextField
        fullWidth
        label="Confirm Password"
        type={showConfirmPassword ? 'text' : 'password'}
        placeholder="Re-enter your password"
        {...register('confirmPassword', {
          required: 'Confirm your password',
          validate: (value) => value === password || 'Passwords do not match'
        })}
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword?.message}
        sx={{ mb: 2.5 }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end" size="small" aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}>
                {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </IconButton>
            </InputAdornment>
          )
        }}
      />

      <TextField
        fullWidth
        select
        label="Role"
        defaultValue="employee"
        {...register('role', { required: 'Role is required' })}
        error={!!errors.role}
        helperText={errors.role?.message}
        sx={{ mb: 3.5 }}
      >
        <MenuItem value="employee">Employee</MenuItem>
        <MenuItem value="admin">Admin</MenuItem>
      </TextField>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        disabled={loading}
        sx={{ mb: 2.5, height: 48, borderRadius: 12, fontWeight: 600, fontSize: '0.9375rem' }}
      >
        {loading ? <CircularProgress size={22} color="inherit" /> : 'Create Account'}
      </Button>

      <Typography variant="body2" sx={{ color: '#6B7280', textAlign: 'center' }}>
        Already have an account?{' '}
        <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 600, color: '#2563EB' }}>
          Sign In
        </Link>
      </Typography>
    </Box>
  );
};

export default Register;
