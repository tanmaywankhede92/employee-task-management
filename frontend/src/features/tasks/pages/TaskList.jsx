import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import TableSortLabel from '@mui/material/TableSortLabel';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import ListItemIcon from '@mui/material/ListItemIcon';
import SearchIcon from '@mui/icons-material/SearchRounded';
import MoreVertIcon from '@mui/icons-material/MoreVertRounded';
import EditIcon from '@mui/icons-material/EditRounded';
import DeleteIcon from '@mui/icons-material/DeleteRounded';
import VisibilityIcon from '@mui/icons-material/VisibilityRounded';
import PageHeader from '../../../components/layout/PageHeader';
import PageContent from '../../../components/common/PageContent';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import StatusChip from '../../../components/common/StatusChip';
import PriorityChip from '../../../components/common/PriorityChip';
import EmptyState from '../../../components/common/EmptyState';
import { TableSkeleton } from '../../../components/common/PageSkeleton';
import { fetchTasks, deleteTask, setFilter, setPage, setSort } from '../redux/taskSlice';
import { formatDate } from '../../../utils/formatters';
import { useAuth } from '../../../hooks/useAuth';
import { useDebounce } from '../../../hooks/useDebounce';
import ConfirmDialog from '../../../components/common/ConfirmDialog';

const TaskList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { items, total, page, limit, filters, sortField, sortOrder, loading } = useSelector((state) => state.tasks);
  const [localSearch, setLocalSearch] = useState(filters.search);
  const [localStatus, setLocalStatus] = useState(filters.status);
  const [localPriority, setLocalPriority] = useState(filters.priority);
  const debouncedSearch = useDebounce(localSearch, 400);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });

  useEffect(() => {
    dispatch(setFilter({ search: debouncedSearch }));
  }, [debouncedSearch, dispatch]);

  useEffect(() => {
    dispatch(setFilter({ status: localStatus, priority: localPriority }));
  }, [localStatus, localPriority, dispatch]);

  useEffect(() => {
    dispatch(fetchTasks({ ...filters, sortField, sortOrder, page, limit }));
  }, [dispatch, filters, sortField, sortOrder, page, limit]);

  const handleChangePage = (event, newPage) => {
    dispatch(setPage(newPage + 1));
  };

  const handleSort = (field) => {
    const isAsc = sortField === field && sortOrder === 'asc';
    dispatch(setSort({ field, order: isAsc ? 'desc' : 'asc' }));
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteTask(deleteDialog.id)).unwrap();
      toast.success('Task deleted successfully');
    } catch {
      toast.error('Failed to delete task');
    }
    setDeleteDialog({ open: false, id: null });
  };

  const basePath = isAdmin ? '/admin/tasks' : '/employee/tasks';

  const breadcrumbs = [
    { label: 'Dashboard', path: isAdmin ? '/admin/dashboard' : '/employee/dashboard' },
    { label: 'Tasks' }
  ];

  return (
    <>
      <PageHeader
        title="Tasks"
        subtitle={isAdmin ? 'Manage all tasks' : 'View your assigned tasks'}
        actionLabel={isAdmin ? 'Create Task' : undefined}
        onAction={isAdmin ? () => navigate('/admin/tasks/add') : undefined}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <PageContent>
        <Card>
        <Box sx={{ p: 3, pb: 1.5, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            size="small"
            placeholder="Search tasks..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#9CA3AF', fontSize: 20 }} /></InputAdornment>
            }}
            sx={{ width: 260, '& .MuiOutlinedInput-root': { bgcolor: '#F9FAFB' } }}
          />
          <TextField
            select
            size="small"
            label="Status"
            value={localStatus}
            onChange={(e) => setLocalStatus(e.target.value)}
            sx={{ width: 140 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="in_progress">In Progress</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
          </TextField>
          <TextField
            select
            size="small"
            label="Priority"
            value={localPriority}
            onChange={(e) => setLocalPriority(e.target.value)}
            sx={{ width: 140 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
            <MenuItem value="urgent">Urgent</MenuItem>
          </TextField>
        </Box>

        {loading && items.length === 0 ? (
          <Box sx={{ p: 3.5 }}>
            <TableSkeleton rows={6} cols={isAdmin ? 6 : 5} />
          </Box>
        ) : items.length === 0 ? (
          <EmptyState
            title="No tasks found"
            description={isAdmin ? 'Create your first task to get started.' : 'You have no assigned tasks yet.'}
            actionLabel={isAdmin ? 'Create Task' : undefined}
            onAction={isAdmin ? () => navigate('/admin/tasks/add') : undefined}
          />
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ pl: 3 }}>
                    <TableSortLabel active={sortField === 'title'} direction={sortField === 'title' ? sortOrder : 'asc'} onClick={() => handleSort('title')}>
                      Title
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'priority'} direction={sortField === 'priority' ? sortOrder : 'asc'} onClick={() => handleSort('priority')}>
                      Priority
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'status'} direction={sortField === 'status' ? sortOrder : 'asc'} onClick={() => handleSort('status')}>
                      Status
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'due_date'} direction={sortField === 'due_date' ? sortOrder : 'asc'} onClick={() => handleSort('due_date')}>
                      Due Date
                    </TableSortLabel>
                  </TableCell>
                  {isAdmin && <TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((task) => (
                  <TableRow
                    key={task.id}
                    hover
                    sx={{ cursor: 'pointer', '&:last-child td': { borderBottom: 'none' } }}
                    onClick={() => navigate(`${basePath}/${task.id}`)}
                  >
                    <TableCell sx={{ pl: 3 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500, color: '#111827' }}>{task.title}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>{task.assigned_to_name || 'Unassigned'}</Typography>
                    </TableCell>
                    <TableCell><PriorityChip priority={task.priority} /></TableCell>
                    <TableCell><StatusChip status={task.status} /></TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>{formatDate(task.due_date)}</Typography>
                    </TableCell>
                    {isAdmin && (
                      <TableCell align="right" sx={{ pr: 3 }}>
                        <IconButton
                          size="small"
                          onClick={(e) => { e.stopPropagation(); setAnchorEl(e.currentTarget); setSelectedId(task.id); }}
                          sx={{ color: '#9CA3AF' }}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {items.length > 0 && (
          <TablePagination
            component="div"
            count={total}
            page={page - 1}
            onPageChange={handleChangePage}
            rowsPerPage={limit}
            rowsPerPageOptions={[limit]}
          />
        )}
      </Card>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        onClick={() => setAnchorEl(null)}
        slotProps={{ paper: { sx: { minWidth: 170, borderRadius: 2.5, p: 0.5 } } }}
      >
        <MenuItem onClick={() => { navigate(`${basePath}/${selectedId}`); }} sx={{ borderRadius: 2 }}>
          <ListItemIcon><VisibilityIcon fontSize="small" sx={{ color: '#6B7280' }} /></ListItemIcon>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>View</Typography>
        </MenuItem>
        <MenuItem onClick={() => { navigate(`${basePath}/${selectedId}/edit`); }} sx={{ borderRadius: 2 }}>
          <ListItemIcon><EditIcon fontSize="small" sx={{ color: '#6B7280' }} /></ListItemIcon>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>Edit</Typography>
        </MenuItem>
        <MenuItem onClick={() => { setDeleteDialog({ open: true, id: selectedId }); }} sx={{ borderRadius: 2, color: '#EF4444' }}>
          <ListItemIcon><DeleteIcon fontSize="small" sx={{ color: '#EF4444' }} /></ListItemIcon>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>Delete</Typography>
        </MenuItem>
      </Menu>

      <ConfirmDialog
        open={deleteDialog.open}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteDialog({ open: false, id: null })}
      />
      </PageContent>
    </>
  );
};

export default TaskList;
