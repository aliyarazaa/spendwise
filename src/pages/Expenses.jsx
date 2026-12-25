import { useState } from 'react';
import { useExpenses, categories } from '../context/ExpenseContext';

const empty = { title: '', amount: '', category: 'Food', date: new Date().toLocaleDateString('en-CA') };

export default function Expenses() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const [form, setForm] = useState(empty);
  const [filter, setFilter] = useState('All');

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) return;
    addExpense({ ...form, amount: Number(form.amount) });
    setForm(empty);
  };

  const visible = expenses.filter((e) => filter === 'All' || e.category === filter);
  const largest = visible.find((e) => e.amount === Math.max(...visible.map((x) => x.amount)));

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Expense title" required value={form.title} onChange={handleChange} />
        <input name="amount" type="number" min="1" placeholder="Amount (PKR)" required value={form.amount} onChange={handleChange} />
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="date" type="date" required value={form.date} onChange={handleChange} />
        <button>Add expense</button>
      </form>
      <p>
        Show:{' '}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {['All', ...categories].map((c) => <option key={c}>{c}</option>)}
        </select>
      </p>
      {largest && <p>Largest: {largest.title} (Rs {largest.amount})</p>}
      {visible.length === 0 ? <p>No expenses yet.</p> : visible.map(({ id, title, amount, category, date }) => (
        <div className="row" key={id}>
          <span>{title} <small>({category}, {date})</small></span>
          <span>Rs {amount} <button onClick={() => deleteExpense(id)}>Delete</button></span>
        </div>
      ))}
    </>
  );
}
