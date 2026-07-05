import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

const DRAWER_WIDTH = 270;

const EmployeeLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      <Sidebar
        drawerWidth={DRAWER_WIDTH}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        role="employee"
      />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          width: { lg: `calc(100% - ${DRAWER_WIDTH}px)` },
          minWidth: 0,
          height: '100vh',
          overflow: 'hidden'
        }}
      >
        <Navbar onMenuClick={() => setMobileOpen(!mobileOpen)} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflow: 'auto'
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default EmployeeLayout;
