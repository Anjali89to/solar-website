import React, { useState } from "react";

const VendorRegister = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    state: "",
    pinCode: "",
    gstNumber: "",
    companyName: "",
  });

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.trimStart() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:7000/api/vendors/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Server response:", data);

      if (res.ok) {
        setMessage("✅ Registered successfully! Wait for admin approval.");
        setIsError(false);
        setFormData({
          fullname: "",
          email: "",
          phone: "",
          password: "",
          address: "",
          state: "",
          pinCode: "",
          gstNumber: "",
          companyName: "",
        });
      } else {
        setIsError(true);
        setMessage(data.message || "❌ Registration failed.");
      }
    } catch (err) {
      setIsError(true);
      setMessage("❌ Error: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Vendor Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { label: "Full Name", name: "fullname" },
          { label: "Email", name: "email", type: "email" },
          { label: "Phone", name: "phone", type: "tel" },
          { label: "Password", name: "password", type: "password" },
          { label: "Address", name: "address" },
          { label: "State", name: "state" },
          { label: "Pin Code", name: "pinCode" },
          { label: "GST Number", name: "gstNumber" },
          { label: "Company Name", name: "companyName" },
        ].map(({ label, name, type = "text" }) => (
          <div key={name}>
            <label className="block text-sm font-medium">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-3 py-2 rounded"
            />
          </div>
        ))}

        <button
          type="submit"
          className={`w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 ${
            isLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={isLoading}
        >
          {isLoading ? "Registering..." : "Register"}
        </button>

        {message && (
          <p
            className={`text-center text-sm mt-2 ${
              isError ? "text-red-500" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}
      </form>

      {/* 🔗 Login link */}
      <p className="text-sm mt-4 text-center">
        Already registered?{" "}
        <a href="/vendor/login" className="text-blue-600 hover:underline">
          Login here
        </a>
      </p>
    </div>
  );
};

export default VendorRegister;
