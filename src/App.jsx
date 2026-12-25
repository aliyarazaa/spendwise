import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';

export default function App() {
  return (
    <>
      <nav>
        <strong>SpendWise</strong>
        <span><NavLink to="/">Dashboard</NavLink><NavLink to="/expenses">Expenses</NavLink></span>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
