function ExpenseItem({ expense }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm">
      <div>
        <h3 className="font-semibold text-gray-800">{expense.title}</h3>

        <p className="mt-1 text-sm text-gray-500">{expense.category}</p>
      </div>

      <p className="text-lg font-bold text-purple-600">${expense.amount}</p>
    </div>
  );
}

export default ExpenseItem;
