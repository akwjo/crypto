import React, { useEffect, useState } from "react";
import API from "../utils/api";

function Admin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // Example: You’d need an admin route in backend for this
      try {
        const { data } = await API.get("/auth/all-users"); 
        setUsers(data);
      } catch (err) {
        console.error("Admin fetch failed");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      {users.length > 0 ? (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Username</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Admin</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td className="border p-2">{u.username}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.isAdmin ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}

export default Admin;
