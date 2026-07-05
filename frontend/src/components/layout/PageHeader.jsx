import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const PageHeader = ({ title, subtitle, actionLabel, onAction, actionIcon, breadcrumbs, children }) => {
  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        bgcolor: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E5E7EB'
      }}
    >
      <Container maxWidth="xl" disableGutters>
        <Box sx={{ pt: 3, pb: 3, px: { xs: 2, sm: 3, md: 5, lg: 6 } }}>
          {breadcrumbs && <Box sx={{ mb: 1.25 }}>{breadcrumbs}</Box>}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h1" sx={{ fontSize: '2rem', fontWeight: 700, color: '#111827', letterSpacing: '-0.03em', lineHeight: 1.3 }}>
                {title}
              </Typography>
              {subtitle && (
                <Typography variant="body1" sx={{ mt: 0.5, color: '#6B7280', fontSize: '1rem', fontWeight: 400 }}>
                  {subtitle}
                </Typography>
              )}
            </Box>
            {actionLabel && (
              <Button
                variant="contained"
                startIcon={actionIcon || <AddIcon />}
                onClick={onAction}
                sx={{ height: 44, px: 3, borderRadius: 10, fontWeight: 600, whiteSpace: 'nowrap' }}
              >
                {actionLabel}
              </Button>
            )}
            {children}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default PageHeader;
