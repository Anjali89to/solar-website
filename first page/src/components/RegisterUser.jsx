import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const RegisterUser = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [formData, setFormData] = useState({
    fullname: "",
    address: "",
    email: "",
    phone: "",
    state: "",
    city: "",
    pincode: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.trimStart() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok) {
        setMessage(result.message || "User registered successfully!");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(result.message || "Registration failed");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("Something went wrong!");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-center text-green-700">User Registration</h2>

      {message && <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-center">{message}</div>}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { name: "fullname", placeholder: "Full Name" },
          { name: "address", placeholder: "Address" },
          { name: "email", placeholder: "Email", type: "email" },
          { name: "phone", placeholder: "Phone" },
          { name: "state", placeholder: "State" },
          { name: "city", placeholder: "City" },
          { name: "pincode", placeholder: "Pincode" },
          { name: "password", placeholder: "Password", type: "password" },
        ].map(({ name, placeholder, type = "text" }) => (
          <input
            key={name}
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleChange}
            placeholder={placeholder}
            className="w-full border p-2 rounded"
            required
          />
        ))}

        <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">
          Register as User
        </button>
      </form>

      <p className="text-center mt-4">
        Already registered?{" "}
        <Link to="/login" className="text-blue-600 underline">Login here</Link>
      </p>
    </div>
  );
};

export default RegisterUser;
