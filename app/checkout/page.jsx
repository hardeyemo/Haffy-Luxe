"use client";
import { useCart } from "../../context/CartContext";
import { useState } from "react";
import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";

export default function Checkout() {
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        phone: "",
    });
    const [orderPlaced, setOrderPlaced] = useState(false);

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        setOrderPlaced(true);
        clearCart();
    };

    const increment = (id) => {
        const item = cartItems.find((i) => i.id === id);
        updateQuantity(id, item.quantity + 1);
    };

    const decrement = (id) => {
        const item = cartItems.find((i) => i.id === id);
        if (item.quantity > 1) updateQuantity(id, item.quantity - 1);
    };

    if (orderPlaced)
        return (
            <div className="min-h-screen flex items-center justify-center p-8 bg-gray-100">
                <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
                    <h2 className="text-3xl font-bold mb-4 text-green-700">Order Placed!</h2>
                    <p className="text-gray-700">Thank you, {formData.name}! Your order has been received.</p>
                </div>
            </div>
        );

    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <h2 className="text-3xl font-bold mb-8 text-center text-green-700">Checkout</h2>

            {/* Cart Items */}
            <div className="bg-white p-6 rounded-2xl shadow-lg mb-8 max-w-4xl mx-auto">
                {cartItems.length === 0 ? (
                    <p className="text-center text-gray-500">Your cart is empty.</p>
                ) : (
                    <div className="space-y-6">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between items-center border-b pb-4"
                            >
                                <div>
                                    <p className="font-semibold text-lg">{item.name}</p>
                                    <p className="text-green-700 font-bold text-xl">
                                        ₦{item.price.toLocaleString()}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button
                                        onClick={() => decrement(item.id)}
                                        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                                    >
                                        <FiMinus />
                                    </button>
                                    <span className="w-10 text-center font-medium text-lg">{item.quantity}</span>
                                    <button
                                        onClick={() => increment(item.id)}
                                        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                                    >
                                        <FiPlus />
                                    </button>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="ml-4 text-red-500 hover:text-red-700 transition"
                                    >
                                        <FiTrash2 />
                                    </button>
                                </div>
                            </div>
                        ))}
                        <p className="text-right font-bold text-2xl text-green-700">
                            Total: ₦{totalPrice.toLocaleString()}
                        </p>
                    </div>
                )}
            </div>

            {/* Checkout Form */}
            <form
                onSubmit={handlePlaceOrder}
                className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto space-y-4"
            >
                <h3 className="text-2xl font-bold mb-4 text-green-700">Billing Information</h3>
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
                />
                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
                />
                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-700 focus:outline-none"
                />
                <button
                    type="submit"
                    className="w-full bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition"
                >
                    Place Order
                </button>
            </form>
        </div>
    );
}
