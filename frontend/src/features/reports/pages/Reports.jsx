import { useState, useEffect, useMemo } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import ButtonGroup from '@mui/material/ButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import SearchIcon from '@mui/icons-material/SearchRounded';
import DownloadIcon from '@mui/icons-material/DownloadRounded';
import VisibilityIcon from '@mui/icons-material/VisibilityRounded';
import ImageIcon from '@mui/icons-material/ImageRounded';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdfRounded';
import CloseIcon from '@mui/icons-material/CloseRounded';
import PageHeader from '../../../components/layout/PageHeader';
import PageContent from '../../../components/common/PageContent';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import EmptyState from '../../../components/common/EmptyState';
import StatusChip from '../../../components/common/StatusChip';
import PriorityChip from '../../../components/common/PriorityChip';
import { TableSkeleton } from '../../../components/common/PageSkeleton';
import api from '../../../api/axios';
import { formatDate, formatDateTime } from '../../../utils/formatters';

const TABS = ['completed', 'pending', 'employee-wise'];

const TASK_COLUMNS = [
  { key: 'title', label: 'Title' },
  { key: 'assigned_to_name', label: 'Assigned To' },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'start_date', label: 'Start Date' },
  { key: 'due_date', label: 'Due Date' },
  { key: 'attachment_url', label: 'Attachment' },
  { key: 'actions', label: 'Actions' }
];

const EMPLOYEE_COLUMNS = [
  { key: 'full_name', label: 'Employee' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
  { key: 'designation', label: 'Designation' },
  { key: 'total_tasks', label: 'Total Tasks' },
  { key: 'completed_tasks', label: 'Completed' },
  { key: 'pending_tasks', label: 'Pending' },
  { key: 'overdue_tasks', label: 'Overdue' }
];

const Reports = () => {
  const [tab, setTab] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);

  const isTaskTab = tab < 2;

  useEffect(() => {
    setSearch('');
    fetchData();
  }, [tab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const type = TABS[tab];
      const { data: res } = await api.get(`/reports/${type}`);
      setData(res.data || []);
    } catch {
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = useMemo(() => {
    if (!search || !isTaskTab) return data;
    const q = search.toLowerCase();
    return data.filter(
      (row) =>
        (row.title && row.title.toLowerCase().includes(q)) ||
        (row.assigned_to_name && row.assigned_to_name.toLowerCase().includes(q))
    );
  }, [data, search, isTaskTab]);

  const handleExport = async (format) => {
    const type = TABS[tab];
    const ext = format === 'csv' ? 'csv' : 'xlsx';
    try {
      const response = await api.get(`/reports/export/${format}?type=${type}`, { responseType: 'blob' });
      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}-report.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const columns = isTaskTab ? TASK_COLUMNS : EMPLOYEE_COLUMNS;

  const breadcrumbs = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Reports' }
  ];

  const renderCell = (row, col) => {
    if (col.key === 'actions') {
      return (
        <Tooltip title="View Details" arrow>
          <IconButton
            size="small"
            onClick={() => setSelectedTask(row)}
            sx={{ color: '#6B7280', '&:hover': { color: '#2563EB' } }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      );
    }

    if (col.key === 'attachment_url') {
      const value = row[col.key];
      return value ? (
        <Tooltip title="Open file" arrow>
          <IconButton
            size="small"
            component="a"
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: '#6B7280', '&:hover': { color: '#2563EB' } }}
          >
            {/\.(png|jpe?g|gif|webp)$/i.test(value) ? <ImageIcon fontSize="small" /> : <PictureAsPdfIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      ) : (
        <Typography variant="body2" sx={{ color: '#9CA3AF' }}>—</Typography>
      );
    }

    const value = row[col.key];
    if (col.key === 'status') return <StatusChip status={value} />;
    if (col.key === 'priority') return <PriorityChip priority={value} />;
    if (col.key === 'start_date' || col.key === 'due_date') return formatDate(value);
    if (col.key === 'title') {
      return (
        <Typography variant="body2" sx={{ fontWeight: 500, color: '#111827', maxWidth: 220 }} noWrap>
          {value || '-'}
        </Typography>
      );
    }
    if (col.key === 'assigned_to_name' || col.key === 'full_name') {
      return (
        <Typography variant="body2" sx={{ color: '#6B7280' }}>{value || 'Unassigned'}</Typography>
      );
    }
    if (col.key === 'total_tasks' || col.key === 'completed_tasks' || col.key === 'pending_tasks' || col.key === 'overdue_tasks') {
      return (
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{value ?? 0}</Typography>
      );
    }
    return (
      <Typography variant="body2" sx={{ color: '#6B7280' }}>{value || '-'}</Typography>
    );
  };

  return (
    <Box>
      <PageHeader title="Reports" subtitle="Generate and export task reports" breadcrumbs={<Breadcrumbs items={breadcrumbs} />} />

      <PageContent>
        <Card>
          <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3.5, pt: 3, pb: 0.5, flexWrap: 'wrap', gap: 2 }}>
              <Tabs
                value={tab}
                onChange={(e, v) => setTab(v)}
                sx={{ minHeight: 48, '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.875rem', minHeight: 48 } }}
              >
                <Tab label="Completed Tasks" />
                <Tab label="Pending Tasks" />
                <Tab label="Employee Wise" />
              </Tabs>
              <ButtonGroup size="small" variant="outlined" sx={{ borderRadius: 10 }}>
                <Button startIcon={<DownloadIcon />} onClick={() => handleExport('csv')} sx={{ borderRadius: 10 }}>CSV</Button>
                <Button startIcon={<DownloadIcon />} onClick={() => handleExport('excel')} sx={{ borderRadius: 10 }}>Excel</Button>
              </ButtonGroup>
            </Box>

            {isTaskTab && (
              <Box sx={{ px: 3.5, pt: 2, pb: 1 }}>
                <TextField
                  size="small"
                  placeholder="Search by title or employee..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#9CA3AF', fontSize: 20 }} /></InputAdornment>
                  }}
                  sx={{ width: 320, '& .MuiOutlinedInput-root': { bgcolor: '#F9FAFB' } }}
                />
              </Box>
            )}

            <Box sx={{ p: 3, pt: 2 }}>
              {loading ? (
                <TableSkeleton rows={5} cols={columns.length} />
              ) : filteredData.length === 0 ? (
                <EmptyState title="No data available" description={search ? 'No results match your search.' : 'There are no records for this report type.'} />
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {columns.map((col) => (
                          <TableCell key={col.key} sx={{ whiteSpace: 'nowrap' }}>
                            {col.label}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredData.map((row, i) => (
                        <TableRow key={i} sx={{ '&:last-child td': { borderBottom: 'none' } }}>
                          {columns.map((col) => (
                            <TableCell key={col.key}>{renderCell(row, col)}</TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Box>
          </CardContent>
        </Card>
      </PageContent>

      <Dialog
        open={Boolean(selectedTask)}
        onClose={() => setSelectedTask(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>
            Task Details
          </Typography>
          <IconButton size="small" onClick={() => setSelectedTask(null)} sx={{ color: '#9CA3AF' }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2.5 }}>
          {selectedTask && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="subtitle2" sx={{ color: '#111827', fontWeight: 700, fontSize: '1rem', mb: 0.5 }}>
                  {selectedTask.title}
                </Typography>
                {selectedTask.description && (
                  <Typography variant="body2" sx={{ color: '#6B7280', mt: 0.5 }}>
                    {selectedTask.description}
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12}>
                <Divider />
              </Grid>

              <Grid item xs={6}>
                <Field label="Assigned To" value={selectedTask.assigned_to_name || 'Unassigned'} />
              </Grid>
              <Grid item xs={6}>
                <Field label="Assigned By" value={selectedTask.assigned_by_name || 'System'} />
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500, display: 'block', mb: 0.25 }}>Priority</Typography>
                <PriorityChip priority={selectedTask.priority} />
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500, display: 'block', mb: 0.25 }}>Status</Typography>
                <StatusChip status={selectedTask.status} />
              </Grid>
              <Grid item xs={6}>
                <Field label="Start Date" value={formatDate(selectedTask.start_date)} />
              </Grid>
              <Grid item xs={6}>
                <Field label="Due Date" value={formatDate(selectedTask.due_date)} />
              </Grid>
              {selectedTask.completed_at && (
                <Grid item xs={6}>
                  <Field label="Completed Date" value={formatDateTime(selectedTask.completed_at)} />
                </Grid>
              )}
              <Grid item xs={6}>
                <Field label="Created At" value={formatDateTime(selectedTask.created_at)} />
              </Grid>
              {selectedTask.updated_at && (
                <Grid item xs={6}>
                  <Field label="Updated At" value={formatDateTime(selectedTask.updated_at)} />
                </Grid>
              )}

              {selectedTask.attachment_url && (
                <>
                  <Grid item xs={12}>
                    <Divider />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500, display: 'block', mb: 1 }}>Attachment</Typography>
                    {/\.(png|jpe?g|gif|webp)$/i.test(selectedTask.attachment_url) ? (
                      <Box
                        component="a"
                        href={selectedTask.attachment_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ display: 'block', borderRadius: 2, overflow: 'hidden', '&:hover': { opacity: 0.9 } }}
                      >
                        <Box
                          component="img"
                          src={selectedTask.attachment_url}
                          alt="Attachment"
                          sx={{ width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: 2 }}
                        />
                      </Box>
                    ) : (
                      <Button
                        variant="outlined"
                        startIcon={<PictureAsPdfIcon />}
                        href={selectedTask.attachment_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ borderRadius: 10 }}
                        size="small"
                      >
                        View PDF
                      </Button>
                    )}
                  </Grid>
                </>
              )}
            </Grid>
          )}
        </DialogContent>
        <Divider />
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setSelectedTask(null)} variant="contained" sx={{ borderRadius: 10 }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

const Field = ({ label, value }) => (
  <Box>
    <Typography variant="caption" sx={{ color: '#9CA3AF', fontWeight: 500, display: 'block', mb: 0.25 }}>{label}</Typography>
    <Typography variant="body2" sx={{ color: '#111827', fontWeight: 500 }}>{value || '-'}</Typography>
  </Box>
);

export default Reports;