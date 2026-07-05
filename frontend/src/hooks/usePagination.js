import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const usePagination = (sliceName) => {
  const dispatch = useDispatch();
  const state = useSelector((state) => state[sliceName]);

  const pagination = useMemo(() => ({
    page: state.page,
    limit: state.limit,
    total: state.total,
    totalPages: state.totalPages
  }), [state]);

  const handlePageChange = useCallback((event, newPage) => {
    if (sliceName === 'employees') {
      const { setPage } = require('../features/employees/redux/employeeSlice');
      dispatch(setPage(newPage));
    } else if (sliceName === 'tasks') {
      const { setPage } = require('../features/tasks/redux/taskSlice');
      dispatch(setPage(newPage));
    }
  }, [dispatch, sliceName]);

  return { pagination, handlePageChange };
};
