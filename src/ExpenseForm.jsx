import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  function handleSubmit(event) {
    event.preventDefault();

    const expense = {
      title,
      amount: Number(amount),
      category,
    };

    onAddExpense(expense);

    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">Add Expense</h2>

      <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
        {/* Title */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="title"
            className="text-sm font-semibold text-gray-700"
          >
            Title
          </label>

          <input
            id="title"
            type="text"
            placeholder="e.g. Coffee"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Amount */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="amount"
            className="text-sm font-semibold text-gray-700"
          >
            Amount
          </label>

          <input
            id="amount"
            type="number"
            placeholder="e.g. 60"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="category"
            className="text-sm font-semibold text-gray-700"
          >
            Category
          </label>

          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>

        {/* Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700 active:scale-[0.98]"
          >
            Add Expense
          </button>
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
