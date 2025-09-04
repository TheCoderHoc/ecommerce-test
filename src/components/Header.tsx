import React from "react";
import { useCart } from "../context/ShoppingCartContext";

const Header: React.FC = () => {
    const { getTotalItems, toggleCart } = useCart();

    return (
        <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-30">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <h1 className="text-xl font-bold">Product Store</h1>
                <div className="relative">
                    <button
                        onClick={toggleCart}
                        className="bg-gray-200 p-2 rounded-full hover:bg-gray-300 transition-colors relative"
                    >
                        🛒
                        {getTotalItems() > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                                {getTotalItems()}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
