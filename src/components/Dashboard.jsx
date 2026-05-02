import { useExpense } from "../context/ExpenseContext";
import SummaryCard from "./SummaryCard";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";

function Dashboard() {
  const { transactions } = useExpense();

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((a, b) => a + b.amount, 0);

  const balance = income + expense;

  return (
    <>
      <h1 className="title">💰 Expense Dashboard</h1>

      <div className="card-grid">
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expense" value={Math.abs(expense)} />
      </div>

      <div className="section">
        <TransactionForm />
      </div>

      <div className="section">
        <TransactionList transactions={transactions} />
      </div>
    </>
  );
}

export default Dashboard;