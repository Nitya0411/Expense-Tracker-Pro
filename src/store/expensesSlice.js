import { createSlice } from '@reduxjs/toolkit';
import { SEED_EXPENSES } from '../constants';

const STORAGE_KEY = 'et_pro_expenses';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const seed = SEED_EXPENSES();
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses: seed, nextId: seed.length + 1 }));
  return { expenses: seed, nextId: seed.length + 1 };
}

const saved = loadFromStorage();

const expensesSlice = createSlice({
  name: 'expenses',
  initialState: {
    items: saved.expenses,
    nextId: saved.nextId,
  },
  reducers: {
    addExpense: (state, action) => {
      const expense = { ...action.payload, id: state.nextId++ };
      state.items.push(expense);
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses: state.items, nextId: state.nextId }));
    },
    editExpense: (state, action) => {
      const idx = state.items.findIndex(e => e.id === action.payload.id);
      if (idx >= 0) state.items[idx] = action.payload;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses: state.items, nextId: state.nextId }));
    },
    deleteExpense: (state, action) => {
      state.items = state.items.filter(e => e.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses: state.items, nextId: state.nextId }));
    },
  },
});

export const { addExpense, editExpense, deleteExpense } = expensesSlice.actions;
export default expensesSlice.reducer;
