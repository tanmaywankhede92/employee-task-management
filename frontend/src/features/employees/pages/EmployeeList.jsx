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
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import SearchIcon from '@mui/icons-material/SearchRounded';
import MoreVertIcon from '@mui/icons-material/MoreVertRounded';
import EditIcon from '@mui/icons-material/EditRounded';
import DeleteIcon from '@mui/icons-material/DeleteRounded';
import VisibilityIcon from '@mui/icons-material/VisibilityRounded';
import PageHeader from '../../../components/layout/PageHeader';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import PageContent from '../../../components/common/PageContent';
import EmptyState from '../../../components/common/EmptyState';
import { TableSkeleton } from '../../../components/common/PageSkeleton';
import { fetchEmployees, deleteEmployee, setSearch, setPage, setSort } from '../redux/employeeSlice';
import { getInitials, formatDate } from '../../../utils/formatters';
import { useDebounce } from '../../../hooks/useDebounce';
import ConfirmDialog from '../../../components/common/ConfirmDialog';

const EmployeeList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total, page, limit, search, sortField, sortOrder, loading } = useSelector((state) => state.employees);
  const [localSearch, setLocalSearch] = useState(search);
  const debouncedSearch = useDebounce(localSearch, 400);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });

  useEffect(() => {
    dispatch(setSearch(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  useEffect(() => {
    dispatch(fetchEmployees({ search, sortField, sortOrder, page, limit }));
  }, [dispatch, search, sortField, sortOrder, page, limit]);

  const handleChangePage = (event, newPage) => {
    dispatch(setPage(newPage + 1));
  };

  const handleSort = (field) => {
    const isAsc = sortField === field && sortOrder === 'asc';
    dispatch(setSort({ field, order: isAsc ? 'desc' : 'asc' }));
  };

  const handleMenuOpen = (event, id) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteEmployee(deleteDialog.id)).unwrap();
      toast.success('Employee deleted successfully');
    } catch {
      toast.error('Failed to delete employee');
    }
    setDeleteDialog({ open: false, id: null });
  };

  const breadcrumbs = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Employees' }
  ];

  return (
    <>
      <PageHeader
        title="Employees"
        subtitle="Manage your team members"
        actionLabel="Add Employee"
        onAction={() => navigate('/admin/employees/add')}
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <PageContent>
        <Card>
        <Box sx={{ p: 3, pb: 1.5 }}>
          <TextField
            size="small"
            placeholder="Search employees..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#9CA3AF', fontSize: 20 }} /></InputAdornment>
            }}
            sx={{ width: 320, '& .MuiOutlinedInput-root': { bgcolor: '#F9FAFB' } }}
          />
        </Box>

          {loading && items.length === 0 ? (
          <Box sx={{ p: 3.5 }}>
            <TableSkeleton rows={6} cols={7} />
          </Box>
        ) : items.length === 0 ? (
          <EmptyState
            title="No employees found"
            description="Add your first employee to get started."
            actionLabel="Add Employee"
            onAction={() => navigate('/admin/employees/add')}
          />
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ pl: 3 }}>
                    <TableSortLabel active={sortField === 'full_name'} direction={sortField === 'full_name' ? sortOrder : 'asc'} onClick={() => handleSort('full_name')}>
                      Employee
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'email'} direction={sortField === 'email' ? sortOrder : 'asc'} onClick={() => handleSort('email')}>
                      Email
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'department'} direction={sortField === 'department' ? sortOrder : 'asc'} onClick={() => handleSort('department')}>
                      Department
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'designation'} direction={sortField === 'designation' ? sortOrder : 'asc'} onClick={() => handleSort('designation')}>
                      Designation
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === 'created_at'} direction={sortField === 'created_at' ? sortOrder : 'asc'} onClick={() => handleSort('created_at')}>
                      Joined
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((emp) => (
                  <TableRow
                    key={emp.id}
                    hover
                    sx={{ cursor: 'pointer', '&:last-child td': { borderBottom: 'none' } }}
                    onClick={() => navigate(`/admin/employees/${emp.employee_id || emp.id}`)}
                  >
                    <TableCell sx={{ pl: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: '#2563EB', fontSize: '0.8125rem', fontWeight: 600 }}>
                          {getInitials(emp.full_name)}
                        </Avatar>
                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#111827' }}>
                          {emp.full_name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>{emp.email}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>{emp.department || '-'}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>{emp.designation || '-'}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={emp.is_active ? 'Active' : 'Inactive'}
                        size="small"
                        sx={{
                          bgcolor: emp.is_active ? '#D1FAE5' : '#F3F4F6',
                          color: emp.is_active ? '#065F46' : '#6B7280',
                          fontWeight: 600, borderRadius: 6
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>{formatDate(emp.created_at)}</Typography>
                    </TableCell>
                    <TableCell align="right" sx={{ pr: 3 }}>
                      <IconButton
                        size="small"
                        onClick={(e) => { e.stopPropagation(); handleMenuOpen(e, emp.employee_id || emp.id); }}
                        sx={{ color: '#9CA3AF' }}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell>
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
        <MenuItem onClick={() => { const emp = items.find(e => e.id === selectedId || e.employee_id === selectedId); navigate(`/admin/employees/${emp?.employee_id || selectedId}`); }} sx={{ borderRadius: 2 }}>
          <ListItemIcon><VisibilityIcon fontSize="small" sx={{ color: '#6B7280' }} /></ListItemIcon>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>View</Typography>
        </MenuItem>
        <MenuItem onClick={() => { const emp = items.find(e => e.id === selectedId || e.employee_id === selectedId); navigate(`/admin/employees/${emp?.employee_id || selectedId}/edit`); }} sx={{ borderRadius: 2 }}>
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
        title="Delete Employee"
        message="Are you sure you want to delete this employee? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteDialog({ open: false, id: null })}
      />
      </PageContent>
    </>
  );
};

export default EmployeeList;
