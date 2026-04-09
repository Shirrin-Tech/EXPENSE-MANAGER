import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const API = "http://localhost:8081/expenses";

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);
const [selectedCategory, setSelectedCategory] = useState("");
useEffect(() => {
  loadExpenses();
}, [selectedCategory]);

  const loadExpenses = () => {
  if (selectedCategory === "") {
    axios.get(API).then(res => setExpenses(res.data));
  } else {
    axios.get(API + "/category/" + selectedCategory)
      .then(res => setExpenses(res.data));
  }
};

  const saveExpense = () => {
    if (editId) {
      axios.put(API + "/" + editId, {
        title,
        amount,
        category
      }).then(() => {
        setEditId(null);
        setTitle("");
        setAmount("");
        setCategory("");
        loadExpenses();
      });
    } else {
      axios.post(API, {
        title,
        amount,
        category
      }).then(() => {
        setTitle("");
        setAmount("");
        setCategory("");
        loadExpenses();
      });
    }
  };

  const editExpense = (e) => {
    setTitle(e.title);
    setAmount(e.amount);
    setCategory(e.category);
    setEditId(e.id);
  };

  const deleteExpense = (id) => {
    axios.delete(API + "/" + id)
      .then(loadExpenses);
  };

  // 💰 Budget Calculation
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Manager</h2>
      <select onChange={(e) => setSelectedCategory(e.target.value)}>
  <option value="">All</option>
  <option value="monthly">Monthly</option>
  <option value="yearly">Yearly</option>
  <option value="occasional">Occasional</option>
</select>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={saveExpense}>
        {editId ? "Update" : "Save"}
      </button>

      <hr />

      <h3>Total Expense: ₹{total}</h3>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.title}</td>
              <td>{e.amount}</td>
              <td>{e.category}</td>
              <td>
                <button onClick={() => editExpense(e)}>Edit</button>
                <button onClick={() => deleteExpense(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;