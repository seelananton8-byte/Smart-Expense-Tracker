function Summary({ expenses }) {
  const total = expenses.reduce((acc, e) => acc + e.amount, 0);

  const monthly = expenses.reduce((acc, e) => {
    const month = new Date(e.date).toLocaleString("default", { month: "short" });
    acc[month] = (acc[month] || 0) + e.amount;
    return acc;
  }, {});

  return (
    <div className="summary">
      <h2>Total Expense: ₹{total}</h2>
      <h3>Monthly Analytics:</h3>
      {Object.entries(monthly).map(([month, amount]) => (
        <p key={month}>
          {month}: ₹{amount}
        </p>
      ))}
    </div>
  )
}
export default Summary