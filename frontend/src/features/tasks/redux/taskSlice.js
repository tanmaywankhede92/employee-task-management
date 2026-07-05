import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTasksApi, addTaskApi, updateTaskApi, updateTaskStatusApi, deleteTaskApi, fetchTaskApi, uploadAttachmentApi } from '../../../services/taskService';

export const fetchTasks = createAsyncThunk(
  'tasks/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await fetchTasksApi(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch tasks' });
    }
  }
);

export const addTask = createAsyncThunk(
  'tasks/add',
  async (taskData, { rejectWithValue }) => {
    try {
      const { data } = await addTaskApi(taskData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to create task' });
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/update',
  async ({ id, ...taskData }, { rejectWithValue }) => {
    try {
      const { data } = await updateTaskApi(id, taskData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to update task' });
    }
  }
);

export const updateTaskStatus = createAsyncThunk(
  'tasks/updateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const { data } = await updateTaskStatusApi(id, status);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to update status' });
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/delete',
  async (id, { rejectWithValue }) => {
    try {
      await deleteTaskApi(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to delete task' });
    }
  }
);

export const fetchTask = createAsyncThunk(
  'tasks/fetchOne',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await fetchTaskApi(id);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch task' });
    }
  }
);

export const uploadAttachment = createAsyncThunk(
  'tasks/uploadAttachment',
  async ({ id, file }, { rejectWithValue }) => {
    try {
      const { data } = await uploadAttachmentApi(id, file);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to upload attachment' });
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  selectedTask: null,
  filters: { status: '', priority: '', search: '' },
  sortField: 'created_at',
  sortOrder: 'desc',
  loading: false,
  error: null
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action) => { state.filters = { ...state.filters, ...action.payload }; state.page = 1; },
    setPage: (state, action) => { state.page = action.payload; },
    setSort: (state, action) => {
      state.sortField = action.payload.field;
      state.sortOrder = action.payload.order;
    },
    clearSelected: (state) => { state.selectedTask = null; },
    clearError: (state) => { state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch tasks';
      })
      .addCase(fetchTask.pending, (state) => { state.loading = true; })
      .addCase(fetchTask.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTask = action.payload;
      })
      .addCase(fetchTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch task';
      })
      .addCase(addTask.fulfilled, (state) => { state.loading = false; })
      .addCase(updateTask.fulfilled, (state) => { state.loading = false; })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  }
});

export const { setFilter, setPage, setSort, clearSelected, clearError } = taskSlice.actions;
export default taskSlice.reducer;
