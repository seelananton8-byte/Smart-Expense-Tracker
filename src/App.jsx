import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import Filter from "./components/Filter";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [categoryFilter, setCategoryFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const filteredExpenses =
    categoryFilter === "All"
      ? expenses
      : expenses.filter((e) => e.category === categoryFilter);

  return (
    <div className="container">
      <h1 className="smart">Smart Expense Tracker</h1>
      <Summary expenses={filteredExpenses} />
      <ExpenseForm addExpense={addExpense} />
      <Filter setCategoryFilter={setCategoryFilter} />
      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
      />
    </div>
  );
}
export default App;