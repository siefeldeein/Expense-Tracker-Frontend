import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";

import { useEffect, useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/expenses`)
      .then((response) => response.json())
      .then((data) => {
        setExpenses(data);
      });
  }, []);

  function handleAddExpense(expense) {
    fetch(`${import.meta.env.VITE_API_URL}/api/expenses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    })
      .then((response) => response.json())
      .then((savedExpense) => {
        setExpenses((previousExpenses) => [...previousExpenses, savedExpense]);
      });
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">
          Expense Tracker
        </h1>

        <p className="mb-8 text-gray-500">Manage your daily expenses</p>

        <ExpenseForm onAddExpense={handleAddExpense} />

        <ExpenseList expenses={expenses} />
      </div>
    </main>
  );
}

export default App;
