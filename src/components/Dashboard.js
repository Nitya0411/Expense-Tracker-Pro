import React from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { CATEGORIES, MONTHS_SHORT } from '../constants';

function fmt(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function MetricCard({ label, value, color, sub }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value" style={{ color }}>{value}</div>
      {sub && <div className="metric-sub">{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const expenses = useSelector(s => s.expenses.items);
  const budget = useSelector(s => s.budget);
  const filterMonth = useSelector(s => s.ui.filterMonth);

  const now = new Date();
  const y = now.getFullYear();
  const m = String(filterMonth + 1).padStart(2, '0');
  const monthExpenses = expenses.filter(e => e.date.startsWith(`${y}-${m}`));
  const totalSpent = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const remaining = budget.monthly - totalSpent;

  // Top category
  const catTotals = Object.keys(CATEGORIES).map(k => ({
    name: k,
    value: monthExpenses.filter(e => e.category === k).reduce((s, e) => s + e.amount, 0)
  })).filter(c => c.value > 0);
  const topCat = catTotals.reduce((a, c) => c.value > a.value ? c : a, { name: '—', value: 0 });

  // 6-month trend
  const trendData = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(y, now.getMonth() - i, 1);
    const my = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const total = expenses
      .filter(e => e.date.startsWith(`${my}-${mm}`))
      .reduce((s, e) => s + e.amount, 0);
    trendData.push({ month: MONTHS_SHORT[d.getMonth()], total });
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: '#fff', border: '1px solid #e8eaf0', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
          <strong>{label}</strong>: {fmt(payload[0].value)}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const pct = totalSpent ? Math.round(payload[0].value / totalSpent * 100) : 0;
      return (
        <div style={{ background: '#fff', border: '1px solid #e8eaf0', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
          <strong>{payload[0].name}</strong>: {fmt(payload[0].value)} ({pct}%)
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      {/* Metrics */}
      <div className="metrics-grid">
        <MetricCard label="Monthly Budget" value={fmt(budget.monthly)} color="#185FA5" />
        <MetricCard label="Total Spent" value={fmt(totalSpent)} color="#D85A30" sub={`${budget.monthly ? Math.round(totalSpent / budget.monthly * 100) : 0}% of budget`} />
        <MetricCard label="Remaining" value={fmt(Math.abs(remaining))} color={remaining >= 0 ? '#1D9E75' : '#D85A30'} sub={remaining < 0 ? 'Over budget' : 'Left to spend'} />
        <MetricCard label="Top Category" value={topCat.name} color="#BA7517" sub={topCat.value ? fmt(topCat.value) : 'No data'} />
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, marginBottom: 20 }}>
        {/* Bar chart */}
        <div className="card">
          <div className="card-title">📈 Spending Trend (6 Months)</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={trendData} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f8" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `₹${Math.round(v / 1000)}k`} tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="total" fill="#378ADD" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card">
          <div className="card-title">🍩 Category Breakdown</div>
          {catTotals.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={catTotals}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    dataKey="value"
                    nameKey="name"
                  >
                    {catTotals.map((entry) => (
                      <Cell key={entry.name} fill={CATEGORIES[entry.name]?.color || '#888'} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                {catTotals.map(c => {
                  const pct = totalSpent ? Math.round(c.value / totalSpent * 100) : 0;
                  return (
                    <div className="legend-item" key={c.name}>
                      <div className="legend-dot" style={{ background: CATEGORIES[c.name]?.color || '#888' }} />
                      <span>{c.name}</span>
                      <strong>{pct}%</strong>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="empty-state" style={{ padding: '32px 0' }}>
              <div>No expenses this month</div>
            </div>
          )}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="card">
        <div className="card-title">🕓 Recent Transactions</div>
        {monthExpenses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-title">No expenses this month</div>
            <div className="empty-state-sub">Add your first expense to get started</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[...monthExpenses]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 5)
              .map(e => {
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
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
