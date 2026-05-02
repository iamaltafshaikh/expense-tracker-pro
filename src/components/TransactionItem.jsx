import { useExpense } from "../context/ExpenseContext";

function TransactionItem({ transaction }) {
  const { deleteTransaction } = useExpense();

  return (
    <div className="list-item">
      <div>
        <p>{transaction.text}</p>
        <small>{transaction.category} | {transaction.date}</small>
      </div>

      <div>
        <span
          className={
            transaction.amount > 0
              ? "amount-positive"
              : "amount-negative"
          }
        >
          ₹{transaction.amount}
        </span>

        <button
          className="delete-btn"
          onClick={() => deleteTransaction(transaction.id)}
        >
          X
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;