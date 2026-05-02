import TransactionItem from "./TransactionItem";

function TransactionList({ transactions }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      {transactions.map((t) => (
        <TransactionItem key={t.id} transaction={t} />
      ))}
    </div>
  );
}

export default TransactionList;