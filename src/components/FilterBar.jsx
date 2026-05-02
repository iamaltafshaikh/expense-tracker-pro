import { useExpense } from "../context/ExpenseContext";

function FilterBar() {
  const { filterMonth, setFilterMonth } = useExpense();

  return (
    <select
      value={filterMonth}
      onChange={(e) => setFilterMonth(e.target.value)}
      className="p-2 rounded"
    >
      <option value="All">All</option>
      {[...Array(12)].map((_, i) => (
        <option key={i} value={i}>
          Month {i + 1}
        </option>
      ))}
    </select>
  );
}

export default FilterBar;