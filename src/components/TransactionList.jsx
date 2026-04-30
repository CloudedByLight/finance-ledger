import { useState } from 'react';
import { fmtCurrency } from '../lib/format';
import { CATEGORY_COLORS } from './CategoryChart';

function TransactionList({ transactions, categories, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }

  filteredTransactions = [...filteredTransactions].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return b.id - a.id;
  });

  const swatchFor = (cat) => {
    const idx = categories.indexOf(cat);
    return CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
  };

  return (
    <>
      <div className="section-head">
        <h2 className="section-title">
          The <em>Ledger</em>
        </h2>
        <div className="filters" style={{ margin: 0 }}>
          <span className="filter-group">
            Type
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </span>
          <span className="filter-group">
            Category
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="all">All</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </span>
        </div>
      </div>

      <table className="ledger">
        <thead>
          <tr>
            <th className="col-date">Date</th>
            <th>Description</th>
            <th className="col-cat">Category</th>
            <th className="num">Amount</th>
            <th className="actions" aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={5}>No entries match the current filter.</td>
            </tr>
          ) : (
            filteredTransactions.map(t => (
              <tr key={t.id}>
                <td className="col-date">{t.date}</td>
                <td className="col-desc">{t.description}</td>
                <td className="col-cat">
                  <span
                    className="swatch"
                    style={{ background: swatchFor(t.category) }}
                  />
                  {t.category}
                </td>
                <td className={`col-amount ${t.type === "income" ? "income" : "expense"}`}>
                  {t.type === "income" ? "+" : "−"}${fmtCurrency(t.amount)}
                </td>
                <td className="col-actions">
                  <button
                    className="delete-btn"
                    aria-label={`Delete ${t.description}`}
                    onClick={() => {
                      if (window.confirm(`Delete "${t.description}"?`)) {
                        onDelete(t.id);
                      }
                    }}
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}

export default TransactionList;
