import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/ShoppingCartContext";

const ProductPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { products, loading } = useProducts();
    const { addToCart } = useCart();

    const productId = parseInt(id || "0");
    const product = products.find((p) => p.id === productId);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading product...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="p-4">
                <div className="max-w-2xl mx-auto text-center py-12">
                    <svg
                        className="mx-auto h-16 w-16 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                    </svg>
                    <h1 className="text-2xl font-bold text-gray-800 mt-4">
                        Product Not Found
                    </h1>
                    <p className="text-gray-600 mt-2">
                        The product you're looking for doesn't exist or may have
                        been removed.
                    </p>
                    <button
                        onClick={() => navigate("/")}
                        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <button
                onClick={() => navigate("/")}
                className="mb-6 flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            >
                <svg
                    className="w-5 h-5 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    ></path>
                </svg>
                Back to Products
            </button>

            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="p-6">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-96 object-cover rounded-lg"
                            />
                        </div>

                        <div className="p-6">
                            <div className="mb-4">
                                <span className="inline-block bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">
                                    {product.category}
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold text-gray-800 mb-4">
                                {product.name}
                            </h1>
                            <p className="text-gray-600 text-lg mb-6">
                                {product.description}
                            </p>

                            <div className="mb-8">
                                <span className="text-3xl font-bold text-green-600">
                                    ${product.price.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
                                >
                                    <svg
                                        className="w-5 h-5 mr-2"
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
                                    onClick={() => navigate("/")}
                                    className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 py-3 px-6 rounded-lg transition-colors duration-200"
                                >
                                    Continue Shopping
                                </button>
                            </div>

                            <div className="border-t pt-6">
                                <h3 className="font-semibold text-gray-800 mb-3">
                                    Product Details
                                </h3>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="font-medium text-gray-600">
                                            Category:
                                        </span>
                                        <span className="ml-2 text-gray-800">
                                            {product.category}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-600">
                                            Product ID:
                                        </span>
                                        <span className="ml-2 text-gray-800">
                                            #{product.id}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
