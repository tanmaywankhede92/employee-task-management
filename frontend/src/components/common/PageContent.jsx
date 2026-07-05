import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

const PageContent = ({ children, maxWidth = 'xl' }) => (
  <Box sx={{ px: { xs: 2, sm: 3, md: 5, lg: 6 }, pt: { xs: 2, sm: 3, md: 4 }, pb: { xs: 3, sm: 4, md: 5 } }}>
    <Container maxWidth={maxWidth} disableGutters>
      {children}
    </Container>
  </Box>
);

export default PageContent;
