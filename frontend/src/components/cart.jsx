import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const normalizedCart = savedCart.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
      image:
        item.image ||
        item.image1 ||
        "https://dummyimage.com/150x150/cccccc/ffffff&text=No+Image",
    }));

    setCartItems(normalizedCart);
    localStorage.setItem("cart", JSON.stringify(normalizedCart));
  }, []);

  const updateCart = (updatedItems) => {
    setCartItems(updatedItems);
    localStorage.setItem("cart", JSON.stringify(updatedItems));
  };

  const increaseQuantity = (index) => {
    const updatedItems = [...cartItems];
    updatedItems[index].quantity += 1;
    updateCart(updatedItems);
  };

  const decreaseQuantity = (index) => {
    const updatedItems = [...cartItems];
    if (updatedItems[index].quantity > 1) {
      updatedItems[index].quantity -= 1;
      updateCart(updatedItems);
    }
  };

  const removeItem = (index) => {
    const updatedItems = [...cartItems];
    updatedItems.splice(index, 1);
    updateCart(updatedItems);
  };

  // ✅ Utility to sanitize and convert price to number
  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    if (typeof price === "string") {
      const cleaned = price.replace(/[₹,]/g, "").trim();
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + parsePrice(item.price) * (item.quantity || 1),
    0
  );

  const handleCheckoutClick = () => {
    navigate("/checkout");
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-6">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-center border rounded-lg p-4 shadow-sm gap-4"
              >
                <img
                  src={item.image}
                  alt={item.title || "Product"}
                  className="w-full max-w-[150px] h-32 object-contain rounded"
                />
                <div className="flex-1 w-full">
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {item.title || "Untitled"}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Size: {item.size || "N/A"}
                  </p>
                  <p className="text-green-600 font-bold mt-2 text-lg">
                    ₹{parsePrice(item.price).toFixed(2)}
                  </p>

                  <div className="flex items-center mt-4 space-x-3">
                    <button
                      onClick={() => decreaseQuantity(index)}
                      className="px-4 py-2 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span className="min-w-[30px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQuantity(index)}
                      className="px-4 py-2 bg-gray-200 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(index)}
                      className="ml-6 text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-right text-xl font-semibold">
            Total: ₹{totalPrice.toFixed(2)}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleCheckoutClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded text-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
