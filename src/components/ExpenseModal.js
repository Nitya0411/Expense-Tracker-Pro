import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addExpense, editExpense } from '../store/expensesSlice';
import { closeModal } from '../store/uiSlice';
import { CATEGORIES } from '../constants';

const defaultForm = {
  name: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
};

export default function ExpenseModal() {
  const dispatch = useDispatch();
  const { showModal, editingId } = useSelector(s => s.ui);
  const expenses = useSelector(s => s.expenses.items);

  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (showModal) {
      if (editingId !== null) {
        const e = expenses.find(x => x.id === editingId);
        if (e) setForm({ name: e.name, amount: e.amount, category: e.category, date: e.date });
      } else {
        setForm(defaultForm);
      }
      setErrors({});
    }
  }, [showModal, editingId, expenses]);

  if (!showModal) return null;

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Description is required';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Date is required';
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const payload = { name: form.name.trim(), amount: Number(form.amount), category: form.category, date: form.date };
    if (editingId !== null) {
      dispatch(editExpense({ ...payload, id: editingId }));
    } else {
      dispatch(addExpense(payload));
    }
    dispatch(closeModal());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') dispatch(closeModal());
    if (e.key === 'Enter') handleSave();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && dispatch(closeModal())} onKeyDown={handleKeyDown}>
      <div className="modal">
        <div className="modal-title">{editingId !== null ? '✏️ Edit Expense' : '➕ Add New Expense'}</div>

        <div className="form-group">
          <label className="form-label">Description *</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Grocery run"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            autoFocus
          />
          {errors.name && <div style={{ fontSize: 12, color: '#D85A30', marginTop: 4 }}>{errors.name}</div>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Amount (₹) *</label>
            <input
              className="form-input"
              type="number"
              placeholder="0"
              min="0"
              value={form.amount}
              onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
            />
            {errors.amount && <div style={{ fontSize: 12, color: '#D85A30', marginTop: 4 }}>{errors.amount}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Date *</label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            />
            {errors.date && <div style={{ fontSize: 12, color: '#D85A30', marginTop: 4 }}>{errors.date}</div>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <select
            className="form-input"
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
          >
            {Object.keys(CATEGORIES).map(k => (
              <option key={k} value={k}>{CATEGORIES[k].icon} {k}</option>
            ))}
          </select>
        </div>

        <div className="modal-actions">
          <button className="btn" onClick={() => dispatch(closeModal())}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {editingId !== null ? 'Save Changes' : 'Add Expense'}
          </button>
        </div>
      </div>
    </div>
  );
}
