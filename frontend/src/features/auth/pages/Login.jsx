import { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { login, clearError } from '../redux/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const onSubmit = (data) => {
    dispatch(login({ ...data, rememberMe }));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, textAlign: 'center', color: '#111827', fontSize: '1.375rem' }}>
        Welcome Back
      </Typography>
      <Typography variant="body2" sx={{ color: '#6B7280', mb: 3.5, textAlign: 'center' }}>
        Sign in to your account
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{typeof error === 'string' ? error : error.message}</Alert>}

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
        placeholder="Enter your password"
        {...register('password', { required: 'Password is required' })}
        error={!!errors.password}
        helperText={errors.password?.message}
        sx={{ mb: 1.5 }}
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

      <FormControlLabel
        control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} size="small" sx={{ '&.Mui-checked': { color: '#2563EB' } }} />}
        label={<Typography variant="body2" sx={{ color: '#6B7280' }}>Remember me</Typography>}
        sx={{ mb: 2.5 }}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        disabled={loading}
        sx={{ mb: 2.5, height: 48, borderRadius: 12, fontWeight: 600, fontSize: '0.9375rem' }}
      >
        {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
      </Button>

      <Typography variant="body2" sx={{ color: '#6B7280', textAlign: 'center' }}>
        Don't have an account?{' '}
        <Link component={RouterLink} to="/register" underline="hover" sx={{ fontWeight: 600, color: '#2563EB' }}>
          Register
        </Link>
      </Typography>
    </Box>
  );
};

export default Login;
