import { fmtCurrency, currencyParts } from '../lib/format';

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const { whole, cents } = currencyParts(balance);
  const isDeficit = balance < 0;
  const sign = isDeficit ? '−' : '';

  const asOf = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <section className="hero">
      <div className="hero-balance">
        <span className="eyebrow">Net Position</span>
        <div className={`balance-figure${isDeficit ? ' deficit' : ''}`}>
          <span className="currency">$</span>
          <span>{sign}{whole}</span>
          <span className="cents">.{cents}</span>
        </div>
        <span className="balance-meta">As of {asOf}</span>
      </div>

      <div className="hero-side">
        <div className="hero-stat">
          <span className="hero-stat-label">Income, received</span>
          <span className="hero-stat-value income">{fmtCurrency(totalIncome)}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-label">Outlays, recorded</span>
          <span className="hero-stat-value expense">{fmtCurrency(totalExpenses)}</span>
        </div>
      </div>
    </section>
  );
}

export default Summary;
