import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: ""
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const response = await axios.get(API_URL);
    setEmployees(response.data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API_URL}/${editId}`, formData);
    } else {
      await axios.post(API_URL, formData);
    }

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      department: "",
      salary: ""
    });

    setEditId(null);
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setFormData(employee);
    setEditId(employee.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchEmployees();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Employee Management</h2>

      <form onSubmit={handleSubmit}>
        <input name="firstName" placeholder="First Name"
          value={formData.firstName} onChange={handleChange} required />

        <input name="lastName" placeholder="Last Name"
          value={formData.lastName} onChange={handleChange} required />

        <input name="email" placeholder="Email"
          value={formData.email} onChange={handleChange} required />

        <input name="department" placeholder="Department"
          value={formData.department} onChange={handleChange} />

        <input name="salary" type="number" placeholder="Salary"
          value={formData.salary} onChange={handleChange} />

        <button type="submit">
          {editId ? "Update" : "Add"} Employee
        </button>
      </form>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
              <td>
                <button onClick={() => handleEdit(emp)}>Edit</button>
                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;