export const CATEGORIES = {
  Food: { color: '#1D9E75', bg: '#E1F5EE', text: '#085041', icon: '🍽️' },
  Transport: { color: '#185FA5', bg: '#E6F1FB', text: '#0C447C', icon: '🚗' },
  Shopping: { color: '#BA7517', bg: '#FAEEDA', text: '#633806', icon: '🛍️' },
  Health: { color: '#D4537E', bg: '#FBEAF0', text: '#72243E', icon: '❤️' },
  Bills: { color: '#534AB7', bg: '#EEEDFE', text: '#3C3489', icon: '📄' },
  Entertainment: { color: '#D85A30', bg: '#FAECE7', text: '#712B13', icon: '🎬' },
  Other: { color: '#888780', bg: '#F1EFE8', text: '#444441', icon: '📦' },
};

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export const SEED_EXPENSES = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return [
    { id: 1, name: 'Grocery run', amount: 2400, category: 'Food', date: `${y}-${m}-02` },
    { id: 2, name: 'Metro pass', amount: 800, category: 'Transport', date: `${y}-${m}-03` },
    { id: 3, name: 'Amazon order', amount: 3200, category: 'Shopping', date: `${y}-${m}-05` },
    { id: 4, name: 'Electricity bill', amount: 1200, category: 'Bills', date: `${y}-${m}-07` },
    { id: 5, name: 'Cinema tickets', amount: 600, category: 'Entertainment', date: `${y}-${m}-09` },
    { id: 6, name: 'Doctor visit', amount: 500, category: 'Health', date: `${y}-${m}-11` },
    { id: 7, name: 'Zomato dinner', amount: 950, category: 'Food', date: `${y}-${m}-13` },
    { id: 8, name: 'Ola cab', amount: 320, category: 'Transport', date: `${y}-${m}-14` },
    { id: 9, name: 'Internet bill', amount: 700, category: 'Bills', date: `${y}-${m}-15` },
    { id: 10, name: 'Gym membership', amount: 1500, category: 'Health', date: `${y}-${m}-16` },
  ];
};

export const DEFAULT_BUDGETS = {
  Food: 5000,
  Transport: 3000,
  Shopping: 5000,
  Health: 3000,
  Bills: 3000,
  Entertainment: 2000,
  Other: 2000,
  monthly: 20000,
};
