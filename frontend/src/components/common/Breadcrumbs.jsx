import { Link as RouterLink } from 'react-router-dom';
import MuiBreadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const Breadcrumbs = ({ items }) => {
  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon sx={{ fontSize: 14, color: '#9CA3AF' }} />}
      aria-label="breadcrumb"
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return isLast || !item.path ? (
          <Typography
            key={item.label}
            variant="caption"
            sx={{ color: isLast ? 'text.primary' : '#9CA3AF', fontWeight: isLast ? 600 : 400, fontSize: '0.8125rem' }}
          >
            {item.label}
          </Typography>
        ) : (
          <Link
            key={item.label}
            component={RouterLink}
            to={item.path}
            variant="caption"
            sx={{ color: '#9CA3AF', fontWeight: 400, fontSize: '0.8125rem', textDecoration: 'none', '&:hover': { color: '#2563EB' } }}
          >
            {item.label}
          </Link>
        );
      })}
    </MuiBreadcrumbs>
  );
};

export default Breadcrumbs;
