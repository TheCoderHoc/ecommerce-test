import React from "react";
import { useCart } from "../context/ShoppingCartContext";

const CheckoutPage: React.FC = () => {
    const { cart, getTotalPrice, removeFromCart } = useCart();

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Checkout</h1>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul className="mb-4">
                        {cart.map((item) => (
                            <li
                                key={item.id}
                                className="flex justify-between mb-2"
                            >
                                <span>
                                    {item.name} x {item.quantity}
                                </span>
                                <span>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="text-right font-bold text-lg">
                        Total: ${getTotalPrice().toFixed(2)}
                    </div>
                    <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
                        Place Order
                    </button>
                </div>
            )}
        </div>
    );
};

export default CheckoutPage;
