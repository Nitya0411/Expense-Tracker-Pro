import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_BUDGETS } from '../constants';

const STORAGE_KEY = 'et_pro_budget';

function loadBudget() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BUDGETS));
  return DEFAULT_BUDGETS;
}

const budgetSlice = createSlice({
  name: 'budget',
  initialState: loadBudget(),
  reducers: {
    updateBudget: (state, action) => {
      const { key, value } = action.payload;
      state[key] = value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    },
  },
});

export const { updateBudget } = budgetSlice.actions;
export default budgetSlice.reducer;
