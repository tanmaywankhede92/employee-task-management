import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

export const CardSkeleton = ({ height = 120 }) => (
  <Skeleton variant="rounded" height={height} sx={{ borderRadius: 3, mb: 0 }} />
);

export const TableSkeleton = ({ rows = 5, cols = 5 }) => (
  <Box>
    <Skeleton variant="rounded" height={44} sx={{ borderRadius: 2, mb: 1 }} />
    {Array.from({ length: rows }).map((_, i) => (
      <Box key={i} sx={{ display: 'flex', gap: 2, py: 1.5 }}>
        {Array.from({ length: cols }).map((_, j) => (
          <Skeleton key={j} variant="rounded" height={20} sx={{ flex: 1, borderRadius: 1 }} />
        ))}
      </Box>
    ))}
  </Box>
);

export const FormSkeleton = () => (
  <Box>
    <Skeleton variant="rounded" height={36} width={240} sx={{ borderRadius: 1, mb: 3 }} />
    <Skeleton variant="rounded" height={56} sx={{ borderRadius: 2, mb: 2 }} />
    <Skeleton variant="rounded" height={56} sx={{ borderRadius: 2, mb: 2 }} />
    <Box sx={{ display: 'flex', gap: 2 }}>
      <Skeleton variant="rounded" height={56} sx={{ flex: 1, borderRadius: 2 }} />
      <Skeleton variant="rounded" height={56} sx={{ flex: 1, borderRadius: 2 }} />
    </Box>
    <Skeleton variant="rounded" height={48} width={160} sx={{ borderRadius: 2, mt: 3, ml: 'auto' }} />
  </Box>
);

export const DashboardCardsSkeleton = ({ count = 5 }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(auto-fit, minmax(200px, 1fr))' }, gap: 3 }}>
    {Array.from({ length: count }).map((_, i) => (
      <Box key={i}>
        <Skeleton variant="rounded" height={110} sx={{ borderRadius: 3 }} />
      </Box>
    ))}
  </Box>
);

export const DetailSkeleton = () => (
  <Box>
    <Skeleton variant="rounded" height={24} width={120} sx={{ borderRadius: 1, mb: 3 }} />
    <Box sx={{ display: 'flex', gap: 3 }}>
      <Box sx={{ flex: 2 }}>
        <Skeleton variant="rounded" height={240} sx={{ borderRadius: 3, mb: 3 }} />
      </Box>
      <Box sx={{ flex: 1 }}>
        <Skeleton variant="rounded" height={200} sx={{ borderRadius: 3 }} />
      </Box>
    </Box>
  </Box>
);

export const ListSkeleton = ({ rows = 6 }) => (
  <Box>
    <Skeleton variant="rounded" height={44} sx={{ borderRadius: 2, mb: 2, width: 280 }} />
    <Skeleton variant="rounded" height={48} sx={{ borderRadius: 2, mb: 1 }} />
    <TableSkeleton rows={rows} cols={5} />
  </Box>
);
