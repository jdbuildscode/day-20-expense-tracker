import { useState } from 'react'

function AddExpense({ onAdd }) {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("food")

  function handleSubmit() {
    if (title.trim() === "" || amount === "") return

    let expense = {
      id: Date.now(),
      title: title,
      amount: parseFloat(amount),
      category: category,
      date: new Date().toLocaleDateString()
    }

    onAdd(expense)
    setTitle("")
    setAmount("")
    setCategory("food")
  }

  return (
    <div className="add-expense">
      <h3>Add Expense</h3>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Expense title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="food">🍔 Food</option>
          <option value="transport">🚗 Transport</option>
          <option value="shopping">🛍️ Shopping</option>
          <option value="bills">📄 Bills</option>
          <option value="entertainment">🎬 Entertainment</option>
          <option value="other">📦 Other</option>
        </select>
        <button onClick={handleSubmit}>Add Expense</button>
      </div>
    </div>
  )
}

export default AddExpense