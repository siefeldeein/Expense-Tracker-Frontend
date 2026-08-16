import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-2xl font-bold text-gray-800">Expenses</h2>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} />
        ))}
      </div>
    </section>
  );
}

export default ExpenseList;
