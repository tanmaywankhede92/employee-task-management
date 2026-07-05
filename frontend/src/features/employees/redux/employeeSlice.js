import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchEmployeesApi, addEmployeeApi, updateEmployeeApi, deleteEmployeeApi, fetchEmployeeApi } from '../../../services/employeeService';

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await fetchEmployeesApi(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch employees' });
    }
  }
);

export const addEmployee = createAsyncThunk(
  'employees/add',
  async (employeeData, { rejectWithValue }) => {
    try {
      const { data } = await addEmployeeApi(employeeData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to add employee' });
    }
  }
);

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, ...employeeData }, { rejectWithValue }) => {
    try {
      const { data } = await updateEmployeeApi(id, employeeData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to update employee' });
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async (id, { rejectWithValue }) => {
    try {
      await deleteEmployeeApi(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to delete employee' });
    }
  }
);

export const fetchEmployee = createAsyncThunk(
  'employees/fetchOne',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await fetchEmployeeApi(id);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch employee' });
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  selectedEmployee: null,
  search: '',
  sortField: 'created_at',
  sortOrder: 'desc',
  loading: false,
  error: null
};

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; state.page = 1; },
    setPage: (state, action) => { state.page = action.payload; },
    setSort: (state, action) => {
      state.sortField = action.payload.field;
      state.sortOrder = action.payload.order;
    },
    clearSelected: (state) => { state.selectedEmployee = null; },
    clearError: (state) => { state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch employees';
      })
      .addCase(addEmployee.fulfilled, (state) => { state.loading = false; })
      .addCase(updateEmployee.fulfilled, (state) => { state.loading = false; })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.items = state.items.filter((e) => (e.employee_id || e.id) !== action.payload);
      })
      .addCase(fetchEmployee.pending, (state) => { state.loading = true; })
      .addCase(fetchEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEmployee = action.payload;
      })
      .addCase(fetchEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch employee';
      });
  }
});

export const { setSearch, setPage, setSort, clearSelected, clearError } = employeeSlice.actions;
export default employeeSlice.reducer;
