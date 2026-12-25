import { createContext, useContext, useState, useEffect } from 'react';

const ExpenseContext = createContext();
export const useExpenses = () => useContext(ExpenseContext);
export const categories = ['Food', 'Transport', 'Bills', 'Shopping', 'Education', 'Other'];

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(() => load('expenses', []));
  const [budget, setBudget] = useState(() => load('budget', 0));

  useEffect(() => localStorage.setItem('expenses', JSON.stringify(expenses)), [expenses]);
  useEffect(() => localStorage.setItem('budget', JSON.stringify(budget)), [budget]);

  const addExpense = (expense) =>
    setExpenses((prev) => [{ ...expense, id: Date.now() }, ...prev]);
  const deleteExpense = (id) =>
    setExpenses((prev) => prev.filter((e) => e.id !== id));

  return (
    <ExpenseContext.Provider value={{ expenses, budget, setBudget, addExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}
