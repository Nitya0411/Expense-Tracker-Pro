import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activeTab: 'overview',
    showModal: false,
    editingId: null,
    filterCategory: 'All',
    filterMonth: new Date().getMonth(),
  },
  reducers: {
    setTab: (state, action) => { state.activeTab = action.payload; },
    openAddModal: (state) => { state.showModal = true; state.editingId = null; },
    openEditModal: (state, action) => { state.showModal = true; state.editingId = action.payload; },
    closeModal: (state) => { state.showModal = false; state.editingId = null; },
    setFilterCategory: (state, action) => { state.filterCategory = action.payload; },
    setFilterMonth: (state, action) => { state.filterMonth = action.payload; },
  },
});

export const { setTab, openAddModal, openEditModal, closeModal, setFilterCategory, setFilterMonth } = uiSlice.actions;
export default uiSlice.reducer;
