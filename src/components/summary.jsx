function Summary({ expenses }) {
  let total = expenses.reduce(function(sum, e) {
    return sum + e.amount
  }, 0)

  let categoryTotals = {}
  expenses.forEach(function(e) {
    if (categoryTotals[e.category]) {
      categoryTotals[e.category] += e.amount
    } else {
      categoryTotals[e.category] = e.amount
    }
  })

  let topCategory = Object.keys(categoryTotals).reduce(function(a, b) {
    return categoryTotals[a] > categoryTotals[b] ? a : b
  }, "")

  return (
    <div className="summary">
      <div className="summary-card total">
        <span className="summary-label">Total Spent</span>
        <span className="summary-amount">₹{total.toFixed(2)}</span>
      </div>
      <div className="summary-card">
        <span className="summary-label">Transactions</span>
        <span className="summary-amount">{expenses.length}</span>
      </div>
      <div className="summary-card">
        <span className="summary-label">Top Category</span>
        <span className="summary-amount">{topCategory || "None"}</span>
      </div>
    </div>
  )
}

export default Summary