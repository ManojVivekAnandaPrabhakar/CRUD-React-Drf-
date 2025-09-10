import React, { useState, useEffect } from "react";
import axios from "axios";

function UserForm({ fetchUsers, userToEdit, setEditUser }) {
  const [formData, setFormData] = useState({
    firstname: "",
    middlename: "",
    lastname: "",
    email: "",
    age: "",
    phone: "",
  });

  useEffect(() => {
    if (userToEdit) {
      setFormData({
        firstname: userToEdit.firstname || "",
        middlename: userToEdit.middlename || "",
        lastname: userToEdit.lastname || "",
        email: userToEdit.email || "",
        age: userToEdit.age || "",
        phone: userToEdit.phone || "",
      });
    }
  }, [userToEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...formData, age: Number(formData.age), phone: Number(formData.phone) };

    const request = userToEdit
      ? axios.put(`http://127.0.0.1:8000/api/users/${userToEdit.id}/`, payload)
      : axios.post("http://127.0.0.1:8000/api/users/", payload);

    request
      .then(() => {
        fetchUsers();
        setEditUser(null);
        setFormData({ firstname: "", middlename: "", lastname: "", email: "", age: "", phone: "" });
      })
      .catch((error) => console.error("Error saving user:", error));
  };

  const fields = [
    { name: "firstname", label: "First Name", type: "text" },
    { name: "middlename", label: "Middle Name", type: "text" },
    { name: "lastname", label: "Last Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "age", label: "Age", type: "number" },
    { name: "phone", label: "Phone", type: "number" },
  ];

  return (
    <div>
      <h2 style={{ textAlign:"center"}}>{userToEdit ? "Edit User" : "Add User"}</h2>

      <form onSubmit={handleSubmit}>
  
  <table style={{ margin: "0 auto" }}>
    <tbody>
      {fields.map((field) => (
        <tr key={field.name}>
          
          <td style={{ padding: "8px", textAlign: "right" }}>
            <label>{field.label}:</label>
          </td>

        
          <td style={{ padding: "8px" }}>
            <input
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              required={field.name !== "middlename"} 
            />
          </td>
        </tr>
      ))}
    </tbody>
  </table>

 
  <div style={{ textAlign: "center", marginTop: "10px" }}>
    <button type="submit">{userToEdit ? "Update" : "Add"} User</button>
  </div>
</form>

    </div>
  );
}

export default UserForm;
