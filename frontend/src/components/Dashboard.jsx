import React, { useState, useEffect } from "react";
import axios from "axios";
import UserForm from "./UserForm";
import UserList from "./UserList";
import "../index.css"; 


function Dashboard() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = () => {
    axios.get("http://127.0.0.1:8000/api/users/")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div >
      <h1 style={{textAlign:"center"
      }}>
        User Management Dashboard
      </h1>

      <div>
        
        <UserForm 
          fetchUsers={fetchUsers} 
          userToEdit={editUser} 
          setEditUser={setEditUser} 
        />

        
        <UserList 
          users={users} 
          fetchUsers={fetchUsers} 
          setEditUser={setEditUser} 
        />
      </div>
    </div>
  );
}

export default Dashboard;
