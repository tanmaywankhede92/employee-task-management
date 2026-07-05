import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const SectionCard = ({ title, subtitle, action, children, sx }) => {
  return (
    <Card sx={{ overflow: 'visible', ...sx }}>
      <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        {(title || action) && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: title ? 3 : 0, flexWrap: 'wrap', gap: 1 }}>
            <Box>
              {title && <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>{title}</Typography>}
              {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
            </Box>
            {action}
          </Box>
        )}
        {children}
      </CardContent>
    </Card>
  );
};

export default SectionCard;
