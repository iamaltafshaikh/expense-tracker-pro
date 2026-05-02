import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";

function TransactionForm() {
  const { addTransaction } = useExpense();

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount || !date) {
      alert("Please fill all fields");
      return;
    }

    const finalAmount =
      type === "expense"
        ? -Math.abs(amount)
        : Math.abs(amount);

    addTransaction({
      id: Date.now(),
      text,
      amount: finalAmount,
      category,
      date,
    });

    // Reset form
    setText("");
    setAmount("");
    setDate("");
    setCategory("Food");
    setType("expense");
  };

  return (
    <div>
      <h2>Add Transaction</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        {/* Description */}
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Amount */}
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* Type Selector */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        {/* Date */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Salary</option>
          <option>Bills</option>
          <option>Other</option>
        </select>

        {/* Button */}
        <button type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;