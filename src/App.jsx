import { useState } from 'react'
import './App.css'
import Summary from './components/Summary'
import CategoryChart from './components/CategoryChart'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import { fmtIssueLine, fmtMastheadDate } from './lib/format'

const categories = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, description: "Salary", amount: 5000, type: "income", category: "salary", date: "2025-01-01" },
    { id: 2, description: "Rent", amount: 1200, type: "expense", category: "housing", date: "2025-01-02" },
    { id: 3, description: "Groceries", amount: 150, type: "expense", category: "food", date: "2025-01-03" },
    { id: 4, description: "Freelance Work", amount: 800, type: "expense", category: "salary", date: "2025-01-05" },
    { id: 5, description: "Electric Bill", amount: 95, type: "expense", category: "utilities", date: "2025-01-06" },
    { id: 6, description: "Dinner Out", amount: 65, type: "expense", category: "food", date: "2025-01-07" },
    { id: 7, description: "Gas", amount: 45, type: "expense", category: "transport", date: "2025-01-08" },
    { id: 8, description: "Netflix", amount: 15, type: "expense", category: "entertainment", date: "2025-01-10" },
  ]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const today = new Date();

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-side">{fmtIssueLine(today)}</div>
        <h1 className="masthead-title">
          The Finance <em>Ledger</em>
        </h1>
        <div className="masthead-side right">{fmtMastheadDate(today)}</div>
      </header>

      <Summary transactions={transactions} today={today} />

      <section className="section category-chart">
        <CategoryChart transactions={transactions} categories={categories} />
      </section>

      <section className="section add-transaction">
        <TransactionForm categories={categories} onAdd={addTransaction} />
      </section>

      <section className="section transactions">
        <TransactionList
          transactions={transactions}
          categories={categories}
          onDelete={deleteTransaction}
        />
      </section>

      <footer className="colophon">
        <span>Set in Fraunces & Hanken Grotesk</span>
        <span>Personal Edition · Privately Held</span>
      </footer>
    </div>
  );
}

export default App
