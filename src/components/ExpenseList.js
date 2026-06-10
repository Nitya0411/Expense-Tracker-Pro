import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteExpense } from '../store/expensesSlice';
import { openEditModal, openAddModal, setFilterCategory } from '../store/uiSlice';
import { CATEGORIES } from '../constants';

function fmt(n) { return '₹' + Number(n).toLocaleString('en-IN'); }

export default function ExpenseList() {
  const dispatch = useDispatch();
  const expenses = useSelector(s => s.expenses.items);
  const { filterCategory, filterMonth } = useSelector(s => s.ui);

  const now = new Date();
  const y = now.getFullYear();
  const m = String(filterMonth + 1).padStart(2, '0');

  let list = [...expenses]
    .filter(e => e.date.startsWith(`${y}-${m}`))
    .sort((a, b) => b.date.localeCompare(a.date));

  if (filterCategory !== 'All') {
    list = list.filter(e => e.category === filterCategory);
  }

  const total = list.reduce((s, e) => s + e.amount, 0);

  const handleDelete = (id) => {
    if (window.confirm('Delete this expense?')) dispatch(deleteExpense(id));
  };

  return (
    <div>
      {/* Filter bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <select
          className="month-select"
          value={filterCategory}
          onChange={e => dispatch(setFilterCategory(e.target.value))}
        >
          <option value="All">All categories</option>
          {Object.keys(CATEGORIES).map(k => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
        <span style={{ fontSize: 13, color: '#888', marginLeft: 4 }}>
          {list.length} transaction{list.length !== 1 ? 's' : ''} · {fmt(total)}
        </span>
        <button className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => dispatch(openAddModal())}>
          + Add Expense
        </button>
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-title">No expenses found</div>
            <div className="empty-state-sub">Try a different filter or add a new expense</div>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => dispatch(openAddModal())}>
              + Add First Expense
            </button>
          </div>
        ) : (
          list.map(e => {
            const cat = CATEGORIES[e.category] || CATEGORIES.Other;
            return (
              <div className="expense-item" key={e.id}>
                <div className="expense-icon" style={{ background: cat.bg }}>{cat.icon}</div>
                <div className="expense-info">
                  <div className="expense-name">{e.name}</div>
                  <div className="expense-meta">
                    <span>{e.date}</span>
                    <span className="cat-pill" style={{ background: cat.bg, color: cat.text }}>{e.category}</span>
                  </div>
                </div>
                <div className="expense-amount" style={{ color: cat.color }}>{fmt(e.amount)}</div>
                <div className="expense-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => dispatch(openEditModal(e.id))} title="Edit">
                    ✏️
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.id)} title="Delete">
                    🗑️
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
