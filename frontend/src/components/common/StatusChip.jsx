import Chip from '@mui/material/Chip';
import { STATUS_COLORS } from '../../constants';
import { getStatusLabel } from '../../utils/formatters';

const StatusChip = ({ status, size = 'small' }) => {
  const colors = STATUS_COLORS[status] || { bg: '#F3F4F6', color: '#6B7280' };
  return (
    <Chip
      label={getStatusLabel(status)}
      size={size}
      sx={{
        bgcolor: colors.bg,
        color: colors.color,
        fontWeight: 600,
        textTransform: 'capitalize',
        fontSize: size === 'small' ? '0.6875rem' : '0.75rem',
        borderRadius: 6
      }}
    />
  );
};

export default StatusChip;
