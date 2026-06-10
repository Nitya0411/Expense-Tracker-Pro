import { configureStore } from '@reduxjs/toolkit';
import expensesReducer from './expensesSlice';
import budgetReducer from './budgetSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    expenses: expensesReducer,
    budget: budgetReducer,
    ui: uiReducer,
  },
});

export default store;
