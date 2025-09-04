import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/ShoppingCartContext";

const CartDrawer: React.FC = () => {
    const {
        cart,
        removeFromCart,
        getTotalItems,
        getTotalPrice,
        isCartOpen,
        toggleCart,
    } = useCart();

    const navigate = useNavigate();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={toggleCart}
            />

            {/* Drawer */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out">
                <div className="flex flex-col h-full">
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between p-4 border-b">
                        <h2 className="text-xl font-bold">
                            Your Cart ({getTotalItems()})
                        </h2>
                        <button
                            onClick={toggleCart}
                            className="text-gray-500 hover:text-gray-700 text-2xl"
                        >
                            ×
                        </button>
                    </div>

                    {/* Drawer Content */}
                    <div className="flex-1 overflow-y-auto p-4">
                        {cart.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-4xl mb-4">🛒</div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    Your cart is empty
                                </h3>
                                <p className="text-gray-500 mb-6">
                                    Add some items to your cart to get started
                                </p>
                                <button
                                    onClick={() => {
                                        toggleCart();
                                        navigate("/");
                                    }}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            <>
                                <ul className="space-y-4">
                                    {cart.map((item) => (
                                        <li
                                            key={item.id}
                                            className="flex items-center border-b pb-4"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded-lg mr-4"
                                            />
                                            <div className="flex-1">
                                                <h3 className="font-medium text-gray-800">
                                                    {item.name}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    Qty: {item.quantity}
                                                </p>
                                                <p className="font-semibold text-green-600">
                                                    $
                                                    {(
                                                        item.price *
                                                        item.quantity
                                                    ).toFixed(2)}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                                className="text-red-500 hover:text-red-700 ml-2"
                                            >
                                                ✕
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>

                    {/* Drawer Footer */}
                    {cart.length > 0 && (
                        <div className="border-t p-4">
                            <div className="flex justify-between font-bold text-lg mb-4">
                                <span>Total:</span>
                                <span>${getTotalPrice().toFixed(2)}</span>
                            </div>
                            <button
                                onClick={() => {
                                    toggleCart();
                                    navigate("/checkout");
                                }}
                                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                Proceed to Checkout
                            </button>
                            <button
                                onClick={toggleCart}
                                className="w-full mt-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default CartDrawer;
