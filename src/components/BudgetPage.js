import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateBudget } from '../store/budgetSlice';
import { CATEGORIES } from '../constants';

function fmt(n) { return '₹' + Number(n).toLocaleString('en-IN'); }

export default function BudgetPage() {
  const dispatch = useDispatch();
  const expenses = useSelector(s => s.expenses.items);
  const budget = useSelector(s => s.budget);
  const filterMonth = useSelector(s => s.ui.filterMonth);

  const now = new Date();
  const y = now.getFullYear();
  const m = String(filterMonth + 1).padStart(2, '0');
  const monthExpenses = expenses.filter(e => e.date.startsWith(`${y}-${m}`));
  const totalSpent = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const remaining = budget.monthly - totalSpent;
  const pctUsed = budget.monthly > 0 ? Math.min(100, Math.round(totalSpent / budget.monthly * 100)) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Monthly budget card */}
      <div className="card">
        <div className="card-title">💰 Monthly Budget</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
          <div>
            <label className="form-label">Set monthly budget</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#888' }}>₹</span>
              <input
                type="number"
                className="form-input"
                style={{ maxWidth: 160 }}
                value={budget.monthly}
                onChange={e => dispatch(updateBudget({ key: 'monthly', value: Number(e.target.value) || 0 }))}
              />
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#888', marginBottom: 6 }}>
              <span>Spent: {fmt(totalSpent)}</span>
              <span>{pctUsed}% used</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{
                width: `${pctUsed}%`,
                background: pctUsed > 100 ? '#E24B4A' : pctUsed > 75 ? '#EF9F27' : '#1D9E75'
              }} />
            </div>
            <div style={{ fontSize: 12, color: remaining >= 0 ? '#1D9E75' : '#D85A30', marginTop: 5 }}>
              {remaining >= 0 ? `✅ ${fmt(remaining)} remaining` : `⚠️ Over by ${fmt(Math.abs(remaining))}`}
            </div>
          </div>
        </div>
      </div>

      {/* Category budgets */}
      <div className="card">
        <div className="card-title">🎯 Category Budgets</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {Object.keys(CATEGORIES).map(k => {
            const cat = CATEGORIES[k];
            const spent = monthExpenses.filter(e => e.category === k).reduce((s, e) => s + e.amount, 0);
            const limit = budget[k] || 0;
            const pct = limit > 0 ? Math.min(100, Math.round(spent / limit * 100)) : 0;
            const over = spent > limit && limit > 0;
            const barColor = over ? '#E24B4A' : pct > 75 ? '#EF9F27' : '#1D9E75';

            return (
              <div key={k}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: cat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                    {cat.icon}
                  </div>
                  <span style={{ fontWeight: 600, fontSize: 14, flex: 1 }}>{k}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                    <span style={{ color: '#888' }}>{fmt(spent)} /</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#888' }}>
                      ₹<input
                        type="number"
                        value={limit}
                        onChange={e => dispatch(updateBudget({ key: k, value: Number(e.target.value) || 0 }))}
                        style={{ width: 90, padding: '3px 8px', border: '1px solid #e0e2ea', borderRadius: 6, background: '#f8f9fc', color: '#1a1a2e', fontSize: 13, fontFamily: 'Inter, sans-serif' }}
                      />
                    </span>
                    {limit > 0 && (
                      <span style={{ fontSize: 12, fontWeight: 600, color: over ? '#D85A30' : '#888', minWidth: 36, textAlign: 'right' }}>
                        {pct}%
                      </span>
                    )}
                  </div>
                </div>
                {limit > 0 && (
                  <>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%`, background: barColor }} />
                    </div>
                    {over && (
                      <div style={{ fontSize: 12, color: '#A32D2D', marginTop: 4 }}>
                        ⚠️ Over by {fmt(spent - limit)}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
