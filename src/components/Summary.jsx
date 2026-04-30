import { fmtCurrency, currencyParts } from '../lib/format';
import { useAnimatedNumber } from '../lib/useAnimatedNumber';

function Summary({ transactions, rangeLabel, rangeEmpty }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const animatedBalance = useAnimatedNumber(balance);
  const animatedIncome = useAnimatedNumber(totalIncome);
  const animatedExpenses = useAnimatedNumber(totalExpenses);

  const { whole, cents } = currencyParts(animatedBalance);
  const isDeficit = animatedBalance < 0;
  const sign = isDeficit ? '−' : '';

  const asOf = rangeEmpty
    ? 'Awaiting date selection'
    : rangeLabel || `As of ${new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })}`;

  return (
    <section className="hero">
      <div className="hero-balance">
        <span className="eyebrow">Net Position</span>
        <div className={`balance-figure${isDeficit ? ' deficit' : ''}`}>
          <span className="currency">$</span>
          <span>{sign}{whole}</span>
          <span className="cents">.{cents}</span>
        </div>
        <span className="balance-meta">{asOf}</span>
      </div>

      <div className="hero-side">
        <div className="hero-stat">
          <span className="hero-stat-label">Income, received</span>
          <span className="hero-stat-value income">{fmtCurrency(animatedIncome)}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-label">Outlays, recorded</span>
          <span className="hero-stat-value expense">{fmtCurrency(animatedExpenses)}</span>
        </div>
      </div>
    </section>
  );
}

export default Summary;
