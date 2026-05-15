function ExpenseList({ expenses, onDelete }) {
  const categoryEmoji = {
    food: "🍔",
    transport: "🚗",
    shopping: "🛍️",
    bills: "📄",
    entertainment: "🎬",
    other: "📦"
  }

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p>No expenses yet. Add one above!</p>
      </div>
    )
  }

  return (
    <div className="expense-list">
      <h3>Expenses ({expenses.length})</h3>
      {expenses.map(function(expense) {
        return (
          <div key={expense.id} className="expense-item">
            <div className="expense-icon">
              {categoryEmoji[expense.category]}
            </div>
            <div className="expense-info">
              <p className="expense-title">{expense.title}</p>
              <p className="expense-meta">{expense.category} • {expense.date}</p>
            </div>
            <div className="expense-right">
              <span className="expense-amount">₹{expense.amount.toFixed(2)}</span>
              <button
                className="delete-btn"
                onClick={() => onDelete(expense.id)}
              >✕</button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ExpenseList