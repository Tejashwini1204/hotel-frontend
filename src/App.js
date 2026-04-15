import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import Login from './Login';

const API = "http://localhost:5000";

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState('');
  const [type, setType] = useState('Asset');

  const [amount, setAmount] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');

  const [selectedIncome, setSelectedIncome] = useState('');
  const [selectedExpense, setSelectedExpense] = useState('');

  const [pnl, setPnl] = useState({ income: 0, expense: 0 });

  useEffect(() => {
    fetchAccounts();
    fetchPNL();
  }, []);

  const fetchAccounts = async () => {
    const res = await axios.get(`${API}/accounts`);
    setAccounts(res.data);
  };

  const fetchPNL = async () => {
    const res = await axios.get(`${API}/transactions/pnl`);
    setPnl(res.data);
  };

  const addAccount = async () => {
    await axios.post(`${API}/accounts`, { name, type });
    setName('');
    fetchAccounts();
  };

  const addSale = async () => {
    await axios.post(`${API}/transactions`, {
      date: new Date(),
      description: "Sale",
      lines: [
        { account_id: 1, debit: amount, credit: 0 },
        { account_id: selectedIncome, debit: 0, credit: amount }
      ]
    });
    setAmount('');
    fetchPNL();
  };

  const addExpense = async () => {
    await axios.post(`${API}/transactions`, {
      date: new Date(),
      description: "Expense",
      lines: [
        { account_id: selectedExpense, debit: expenseAmount, credit: 0 },
        { account_id: 1, debit: 0, credit: expenseAmount }
      ]
    });
    setExpenseAmount('');
    fetchPNL();
  };

  const incomeAccounts = accounts.filter(a => a.type === "Income");
  const expenseAccounts = accounts.filter(a => a.type === "Expense");

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <div className="container">
      <div className="title">Hotel Accounting Dashboard</div>

      {/* Dashboard */}
      <div className="cards">
        <div className="card">
          <h3>Income</h3>
          <p className="income">₹{pnl.income}</p>
        </div>
        <div className="card">
          <h3>Expense</h3>
          <p className="expense">₹{pnl.expense}</p>
        </div>
        <div className="card">
          <h3>Profit</h3>
          <p>₹{pnl.income - pnl.expense}</p>
        </div>
      </div>

      {/* Add Account */}
      <div className="section">
        <h3>Add Account</h3>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <select value={type} onChange={e => setType(e.target.value)}>
          <option>Asset</option>
          <option>Income</option>
          <option>Expense</option>
        </select>
        <button className="btn-blue" onClick={addAccount}>Add</button>
      </div>

      {/* Add Sale */}
      <div className="section">
        <h3>Add Sale</h3>
        <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <select onChange={e => setSelectedIncome(e.target.value)}>
          <option>Select Income Account</option>
          {incomeAccounts.map(a => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <button className="btn-green" onClick={addSale}>Add Sale</button>
      </div>

      {/* Add Expense */}
      <div className="section">
        <h3>Add Expense</h3>
        <input placeholder="Amount" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)} />
        <select onChange={e => setSelectedExpense(e.target.value)}>
          <option>Select Expense Account</option>
          {expenseAccounts.map(a => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <button className="btn-red" onClick={addExpense}>Add Expense</button>
      </div>
    </div>
  );
}

export default App;