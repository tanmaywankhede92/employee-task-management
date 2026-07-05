import Chip from '@mui/material/Chip';
import { PRIORITY_COLORS } from '../../constants';
import { getPriorityLabel } from '../../utils/formatters';

const PriorityChip = ({ priority, size = 'small' }) => {
  const colors = PRIORITY_COLORS[priority] || { bg: '#F3F4F6', color: '#6B7280' };
  return (
    <Chip
      label={getPriorityLabel(priority)}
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

export default PriorityChip;
