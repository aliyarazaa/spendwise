import { useState, useEffect } from 'react';

export default function CurrencyConverter({ amount }) {
  const [rates, setRates] = useState(null);
  const [error, setError] = useState('');
  const [currency, setCurrency] = useState('USD');

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/PKR')
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.result !== 'success') throw new Error();
        setRates(data.rates);
      })
      .catch(() => setError('Could not load exchange rates.'));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!rates) return <p>Loading exchange rates...</p>;

  return (
    <div className="card">
      <p>
        Total spent in{' '}
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {Object.keys(rates).map((code) => <option key={code}>{code}</option>)}
        </select>
      </p>
      <h2>{(amount * rates[currency]).toFixed(2)} {currency}</h2>
      <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a>
    </div>
  );
}
