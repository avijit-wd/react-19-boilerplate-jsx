import { use, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router";

const Cart = () => {
  const { items, removeItem, updateQuantity } = use(CartContext);



  const subtotal = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0,
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Shopping Cart
          </h1>
          <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
            {/* Empty Cart Icon */}
            <div className="mb-6 flex justify-center">
              <svg
                className="w-28 h-28 text-gray-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Cart is Empty
            </h2>

            {/* Description */}
            <p className="text-gray-600 mb-8 text-base leading-relaxed max-w-md mx-auto">
              Your shopping cart is currently empty. Start adding your favorite products and enjoy a great shopping experience!
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8 py-6 border-y border-gray-200">
              <div>
                <p className="text-2xl font-bold text-blue-600">0</p>
                <p className="text-xs text-gray-500 mt-1">Items</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">$0.00</p>
                <p className="text-xs text-gray-500 mt-1">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">0</p>
                <p className="text-xs text-gray-500 mt-1">Savings</p>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              to="/"
              className="inline-block w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition duration-200 shadow-lg transform hover:scale-105"
            >
              Start Shopping
            </Link>

            {/* Alternative link */}
            <p className="text-gray-500 text-sm mt-6">
              Check out our{" "}
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                Featured Products
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="divide-y">
              {items.map((item) => (
                <div key={item.id} className="p-6 flex gap-4">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-32 w-32 object-contain bg-gray-50 p-2 rounded"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <p className="text-2xl font-bold text-blue-600 mb-4">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity and Remove */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, (item.quantity || 1) - 1)
                          }
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                        >
                          −
                        </button>
                        <span className="px-4 py-1 border-l border-r border-gray-300">
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, (item.quantity || 1) + 1)
                          }
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-800 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <p className="text-gray-900 font-semibold">
                      ${(item.price * (item.quantity || 1)).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block text-center bg-blue-100 hover:bg-blue-200 text-gray-900 font-semibold py-3 rounded-lg transition duration-200 mb-2"
              >
                Checkout
              </Link>

              <Link
                to="/"
                className="block text-center bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-lg transition duration-200"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cart;
