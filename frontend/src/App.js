
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    Id: '', Name: '', Email_Id: '', Phone_no: '', Address: '', Post: '', Salary: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get('http://localhost:8000/employees');
    setEmployees(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:8000/employee/${editingId}`, form);
    } else {
      await axios.post('http://localhost:8000/employee', form);
    }
    setForm({ Id: '', Name: '', Email_Id: '', Phone_no: '', Address: '', Post: '', Salary: '' });
    setEditingId(null);
    fetchEmployees();
  };

  const handleEdit = (emp) => {
    setForm(emp);
    setEditingId(emp.Id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8000/employee/${id}`);
    fetchEmployees();
  };

  return (
    <div className="app-container">
      <h2>Employee Management System</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={handleChange}
            placeholder={key.replace('_', ' ')}
            autoComplete="off"
          />
        ))}
        <button type="submit">{editingId ? 'Update' : 'Add'} Employee</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Post</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.Id}>
              <td>{emp.Id}</td>
              <td>{emp.Name}</td>
              <td>{emp.Email_Id}</td>
              <td>{emp.Phone_no}</td>
              <td>{emp.Address}</td>
              <td>{emp.Post}</td>
              <td>{emp.Salary}</td>
              <td className="actions">
                <button className="edit" onClick={() => handleEdit(emp)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(emp.Id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
