import React, { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Checkout = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");
  const [state, setState] = useState("");
  const [address, setAddress] = useState("");

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !pincode || !state || !address) {
      setFormError("Please fill in all fields.");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }

    const pinRegex = /^[1-9][0-9]{5}$/;
    if (!pinRegex.test(pincode)) {
      setFormError("Please enter a valid 6-digit pincode.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          pincode,
          state,
          address,
          paymentMode: "Cash on Delivery",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setFormError("");
        setFormSubmitted(true);
        localStorage.removeItem("cart");
      } else {
        setFormError(data.message || "Order submission failed.");
      }
    } catch (error) {
      console.error(error);
      setFormError("An error occurred while placing the order.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-6 text-center">Checkout Details</h2>

      {formError && (
        <p className="text-red-600 mb-4 text-center font-medium">{formError}</p>
      )}

      {formSubmitted ? (
        <div className="text-center">
          <h3 className="text-xl font-bold text-green-700 mb-4">
            Thank you for your order!
          </h3>
          <p className="text-gray-700 mb-2">Your order will be processed shortly.</p>
          <div className="mt-6 text-left border-t pt-4">
            <h4 className="font-semibold mb-2">Receipt:</h4>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <p><strong>Address:</strong> {address}</p>
            <p><strong>Pincode:</strong> {pincode}</p>
            <p><strong>State:</strong> {state}</p>
            <p><strong>Payment Mode:</strong> Cash on Delivery</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleFormSubmit}>
          <label className="block mb-4">
            <span className="block text-gray-700 font-medium mb-1">Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border rounded"
              placeholder="Your full name"
              required
            />
          </label>

          <label className="block mb-4">
            <span className="block text-gray-700 font-medium mb-1">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block mb-4">
            <span className="block text-gray-700 font-medium mb-1">Phone Number</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border rounded"
              placeholder="10-digit phone number"
              required
            />
          </label>

          <label className="block mb-4">
            <span className="block text-gray-700 font-medium mb-1">Pincode</span>
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full p-3 border rounded"
              placeholder="6-digit pincode"
              required
            />
          </label>

          <label className="block mb-4">
            <span className="block text-gray-700 font-medium mb-1">State</span>
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full p-3 border rounded"
              placeholder="e.g., Delhi"
              required
            />
          </label>

          <label className="block mb-5">
            <span className="block text-gray-700 font-medium mb-1">Address</span>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={4}
              className="w-full p-3 border rounded resize-none"
              placeholder="Your full address"
              required
            />
          </label>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded text-lg font-semibold"
          >
            Place Order (Cash on Delivery)
          </button>
        </form>
      )}
    </div>
  );
};

export default Checkout;
