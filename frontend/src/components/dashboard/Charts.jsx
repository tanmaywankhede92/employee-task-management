import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

const COLORS = ['#2563EB', '#F59E0B', '#22C55E', '#EF4444', '#8B5CF6'];

const SimplePieChart = ({ data }) => {
  if (!data || data.length === 0) return <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No data available</Typography>;
  const total = data.reduce((sum, d) => sum + d.count, 0) || 1;
  let cumulative = 0;

  const slices = data.map((d, i) => {
    const percent = (d.count / total) * 100;
    const startAngle = (cumulative / total) * 360;
    cumulative += d.count;
    const endAngle = (cumulative / total) * 360;

    const x1 = 50 + 40 * Math.cos((startAngle - 90) * (Math.PI / 180));
    const y1 = 50 + 40 * Math.sin((startAngle - 90) * (Math.PI / 180));
    const x2 = 50 + 40 * Math.cos((endAngle - 90) * (Math.PI / 180));
    const y2 = 50 + 40 * Math.sin((endAngle - 90) * (Math.PI / 180));
    const largeArc = percent > 50 ? 1 : 0;

    return {
      path: `M50,50 L${x1},${y1} A40,40 0 ${largeArc},1 ${x2},${y2} Z`,
      color: COLORS[i % COLORS.length],
      label: d.status || d.priority,
      percent: Math.round(percent)
    };
  });

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
      <svg width="160" height="160" viewBox="0 0 100 100">
        {slices.map((s, i) => (
          <path key={i} d={s.path} fill={s.color} stroke="#fff" strokeWidth="1.5" />
        ))}
        <circle cx="50" cy="50" r="22" fill="#fff" />
      </svg>
      <Box sx={{ flex: 1, minWidth: 120 }}>
        {slices.map((s, i) => (
          <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: s.color, flexShrink: 0 }} />
            <Typography variant="body2" sx={{ textTransform: 'capitalize', color: '#6B7280', flex: 1 }}>{s.label}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{s.percent}%</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

const SimpleBarChart = ({ data }) => {
  if (!data || data.length === 0) return <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No data available</Typography>;
  const maxVal = Math.max(...data.map((d) => d.count), 1);

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 200, pt: 2, px: 1 }}>
      {data.map((d, i) => (
        <Box key={i} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
          <Typography variant="caption" sx={{ fontWeight: 600, color: '#6B7280', mb: 0.5 }}>{d.count}</Typography>
          <Box
            sx={{
              width: '100%',
              maxWidth: 48,
              height: `${(d.count / maxVal) * 160}px`,
              minHeight: 8,
              bgcolor: COLORS[i % COLORS.length],
              borderRadius: '6px 6px 0 0',
              transition: 'height 300ms ease'
            }}
          />
          <Typography variant="caption" sx={{ mt: 1, textTransform: 'capitalize', textAlign: 'center', color: '#6B7280', fontWeight: 500 }}>
            {d.status || d.priority}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

const Charts = ({ statusDistribution, priorityDistribution }) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent sx={{ p: 3.5, '&:last-child': { pb: 3.5 } }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#111827' }}>Task Status</Typography>
            <SimplePieChart data={statusDistribution} />
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent sx={{ p: 3.5, '&:last-child': { pb: 3.5 } }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#111827' }}>Priority Distribution</Typography>
            <SimpleBarChart data={priorityDistribution} />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Charts;
