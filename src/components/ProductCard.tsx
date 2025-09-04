import React from "react";
import { type Product } from "../data/mockData";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover object-top"
                />
                <div className="absolute top-2 right-2">
                    <span className="bg-white bg-opacity-90 text-xs font-medium px-2 py-1 rounded-full">
                        {product.category}
                    </span>
                </div>
            </div>

            <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-lg mb-2 truncate">
                    {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description}
                </p>
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-600">
                        ${product.price.toFixed(2)}
                    </span>
                </div>

                <div className="flex gap-2 mt-4">
                    <button
                        onClick={() => onAddToCart(product)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                    >
                        <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m6-5V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2"
                            ></path>
                        </svg>
                        Add to Cart
                    </button>
                    <button
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
