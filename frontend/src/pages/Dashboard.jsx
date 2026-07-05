import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useAuth } from '../hooks/useAuth';
import { fetchAdminDashboard, fetchEmployeeDashboard } from '../features/dashboard/redux/dashboardSlice';
import DashboardCards from '../components/dashboard/DashboardCards';
import Charts from '../components/dashboard/Charts';
import RecentTasks from '../components/dashboard/RecentTasks';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHeader from '../components/layout/PageHeader';
import PageContent from '../components/common/PageContent';
import { DashboardCardsSkeleton } from '../components/common/PageSkeleton';
import Skeleton from '@mui/material/Skeleton';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { isAdmin } = useAuth();
  const { stats, charts, recentTasks, upcomingDeadlines, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    if (isAdmin) {
      dispatch(fetchAdminDashboard());
    } else {
      dispatch(fetchEmployeeDashboard());
    }
  }, [dispatch, isAdmin]);

  const breadcrumbs = [{ label: 'Dashboard' }];

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle={`Overview of your ${isAdmin ? 'organization' : 'tasks'}`}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <PageContent>
        {loading && !stats ? (
          <DashboardCardsSkeleton count={isAdmin ? 5 : 4} />
        ) : (
          <DashboardCards stats={stats} isAdmin={isAdmin} />
        )}

        {isAdmin && (
          <Box sx={{ mt: 4 }}>
            {loading && !charts ? (
              <Grid container spacing={3}>
                {[1, 2].map((i) => (
                  <Grid item xs={12} md={6} key={i}>
                    <Skeleton variant="rounded" height={280} sx={{ borderRadius: 3 }} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              charts && (
                <Charts
                  statusDistribution={charts.statusDistribution || []}
                  priorityDistribution={charts.priorityDistribution || []}
                />
              )
            )}
          </Box>
        )}

        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid item xs={12} md={isAdmin ? 7 : 6}>
            {loading && !recentTasks?.length ? (
              <Skeleton variant="rounded" height={280} sx={{ borderRadius: 3 }} />
            ) : (
              <RecentTasks tasks={recentTasks} title={isAdmin ? 'Latest Tasks' : 'Recent Tasks'} />
            )}
          </Grid>
          {!isAdmin && (
            <Grid item xs={12} md={6}>
              {loading && !upcomingDeadlines?.length ? (
                <Skeleton variant="rounded" height={280} sx={{ borderRadius: 3 }} />
              ) : (
                <RecentTasks tasks={upcomingDeadlines} title="Upcoming Deadlines" />
              )}
            </Grid>
          )}
        </Grid>
      </PageContent>
    </Box>
  );
};

export default Dashboard;
