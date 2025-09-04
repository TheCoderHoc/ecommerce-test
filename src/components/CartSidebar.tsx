import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/ShoppingCartContext";

const CartSidebar: React.FC = () => {
    const { cart, removeFromCart, getTotalItems, getTotalPrice } = useCart();
    const navigate = useNavigate();

    return (
        <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg p-4 overflow-auto z-20">
            <h2 className="text-xl font-bold mb-4">
                Your Cart ({getTotalItems()})
            </h2>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <ul className="space-y-4">
                        {cart.map((item) => (
                            <li
                                key={item.id}
                                className="flex justify-between items-center border-b pb-2"
                            >
                                <div className="flex-1">
                                    <h3 className="font-medium">{item.name}</h3>
                                    <p className="text-sm text-gray-600">
                                        Qty: {item.quantity}
                                    </p>
                                    <p className="font-semibold">
                                        $
                                        {(item.price * item.quantity).toFixed(
                                            2
                                        )}
                                    </p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 hover:text-red-700 ml-2"
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between font-bold text-lg mb-4">
                            <span>Total:</span>
                            <span>${getTotalPrice().toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => navigate("/checkout")}
                            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition-colors"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartSidebar;
