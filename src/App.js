import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTab, setFilterMonth, openAddModal } from './store/uiSlice';
import { MONTHS } from './constants';
import Dashboard from './components/Dashboard';
import ExpenseList from './components/ExpenseList';
import BudgetPage from './components/BudgetPage';
import ExpenseModal from './components/ExpenseModal';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { activeTab, filterMonth } = useSelector(s => s.ui);
  const now = new Date();

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-brand">
          <span className="header-icon">💰</span>
          <div>
            <h1 className="header-title">ExpenseTracker Pro</h1>
            <p className="header-sub">Personal Finance Dashboard</p>
          </div>
        </div>
        <div className="header-controls">
          <select
            className="month-select"
            value={filterMonth}
            onChange={e => dispatch(setFilterMonth(Number(e.target.value)))}
          >
            {MONTHS.map((m, i) => (
              <option key={i} value={i}>{m} {now.getFullYear()}</option>
            ))}
          </select>
          {activeTab === 'expenses' && (
            <button className="btn btn-primary" onClick={() => dispatch(openAddModal())}>
              + Add Expense
            </button>
          )}
        </div>
      </header>

      <nav className="app-nav">
        {['overview', 'expenses', 'budget'].map(tab => (
          <button
            key={tab}
            className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => dispatch(setTab(tab))}
          >
            {tab === 'overview' && '📊 '}
            {tab === 'expenses' && '📋 '}
            {tab === 'budget' && '🎯 '}
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === 'overview' && <Dashboard />}
        {activeTab === 'expenses' && <ExpenseList />}
        {activeTab === 'budget' && <BudgetPage />}
      </main>

      <ExpenseModal />
    </div>
  );
}

export default App;
