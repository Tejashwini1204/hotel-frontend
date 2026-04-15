import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = "http://localhost:5000";

function App() {
  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    const res = await axios.get(`${API}/accounts`);
    setAccounts(res.data);
  };

  const addAccount = async () => {
    await axios.post(`${API}/accounts`, { name, type });
    fetchAccounts();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Hotel Accounting</h1>

      <h3>Add Account</h3>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Type" onChange={e => setType(e.target.value)} />
      <button onClick={addAccount}>Add</button>

      <h3>Accounts</h3>
      <ul>
        {accounts.map(a => (
          <li key={a.id}>{a.name} - {a.type}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;