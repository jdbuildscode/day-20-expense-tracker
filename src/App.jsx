import { useState, useEffect } from 'react'
import './App.css'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'

function App() {
  const [expenses, setExpenses] = useState([])
  const [filter, setFilter] = useState("all")

  // Load from localStorage on startup
  useEffect(function() {
    let saved = localStorage.getItem("expenses")
    if (saved) {
      setExpenses(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage when expenses change
  useEffect(function() {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  function addExpense(expense) {
    setExpenses([...expenses, expense])
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter(function(e) {
      return e.id !== id
    }))
  }

  let filteredExpenses = expenses.filter(function(e) {
    if (filter === "all") return true
    return e.category === filter
  })

  let categories = ["all", "food", "transport", "shopping", "bills", "entertainment", "other"]

  return (
    <div className="app">
      <div className="container">

        <div className="header">
          <h1>💰 Expense Tracker</h1>
          <p>Track your spending. Stay in control.</p>
        </div>

        <Summary expenses={expenses} />

        <AddExpense onAdd={addExpense} />

        <div className="filter-section">
          <h3>Filter by Category</h3>
          <div className="filter-buttons">
            {categories.map(function(cat) {
              return (
                <button
                  key={cat}
                  className={filter === cat ? "filter-btn active" : "filter-btn"}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <ExpenseList
          expenses={filteredExpenses}
          onDelete={deleteExpense}
        />

      </div>
    </div>
  )
}

export default App