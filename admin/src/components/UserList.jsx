import React, { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Fetch all users from API
  const fetchUsers = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/users/all`);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  // Delete a user by ID
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${BASE_URL}/api/users/${id}`, {
        method: "DELETE",
      });

      const result = await res.json();
      alert(result.message || "User deleted.");
      fetchUsers(); // Refresh user list
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-center">Registered Users</h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-center text-red-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-[800px] w-full bg-white border border-gray-300 rounded shadow">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-sm">
                <th className="py-2 px-3 border">#</th>
                <th className="py-2 px-3 border">Full Name</th>
                <th className="py-2 px-3 border">Email</th>
                <th className="py-2 px-3 border">Phone</th>
                <th className="py-2 px-3 border">City</th>
                <th className="py-2 px-3 border">State</th>
                <th className="py-2 px-3 border">Pincode</th>
                <th className="py-2 px-3 border">Address</th>
                <th className="py-2 px-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user._id} className="text-center hover:bg-gray-50 text-sm">
                  <td className="py-2 px-3 border">{index + 1}</td>
                  <td className="py-2 px-3 border">{user.fullname}</td>
                  <td className="py-2 px-3 border">{user.email}</td>
                  <td className="py-2 px-3 border">{user.phone}</td>
                  <td className="py-2 px-3 border">{user.city}</td>
                  <td className="py-2 px-3 border">{user.state}</td>
                  <td className="py-2 px-3 border">{user.pincode}</td>
                  <td className="py-2 px-3 border">{user.address}</td>
                  <td className="py-2 px-3 border">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;
