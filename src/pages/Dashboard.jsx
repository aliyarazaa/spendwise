import { useState } from 'react';
import { useExpenses, categories } from '../context/ExpenseContext';
import SummaryCard from '../components/SummaryCard';
import CurrencyConverter from '../components/CurrencyConverter';

const sum = (list) => list.reduce((total, { amount }) => total + amount, 0);

export default function Dashboard() {
  const { expenses, budget, setBudget } = useExpenses();
  const [input, setInput] = useState(budget || '');

  const month = new Date().toLocaleDateString('en-CA').slice(0, 7);
  const monthly = expenses.filter((e) => e.date.startsWith(month));
  const spent = sum(monthly);

  const saveBudget = (e) => {
    e.preventDefault();
    setBudget(Number(input));
  };

  return (
    <>
      <form onSubmit={saveBudget}>
        <input type="number" min="1" required placeholder="Monthly budget (PKR)"
          value={input} onChange={(e) => setInput(e.target.value)} />
        <button>Set budget</button>
      </form>
      <div className="grid">
        <SummaryCard label="Budget" value={`Rs ${budget}`} />
        <SummaryCard label="Spent this month" value={`Rs ${spent}`} />
        <SummaryCard label="Remaining" value={`Rs ${budget - spent}`} />
      </div>
      {budget > 0 && <progress max={budget} value={spent} />}
      {budget > 0 && spent > budget && <p className="error">You are over budget!</p>}
      <h3>By category (this month)</h3>
      {categories.map((c) => (
        <div className="row" key={c}>
          <span>{c}</span>
          <span>Rs {sum(monthly.filter((e) => e.category === c))}</span>
        </div>
      ))}
      <CurrencyConverter amount={spent} />
    </>
  );
}
