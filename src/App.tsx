import React, { useState } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useLocation,
} from "react-router-dom";
import LoginForm from "./components/LoginForm";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import ProductManagementPage from "./pages/ProductManagementPage";
import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";
import { ProductProvider } from "./context/ProductContext";
import "./App.css";
import CheckoutPage from "./pages/CheckOutPage";
import { CartProvider } from "./context/ShoppingCartContext";

const Navigation: React.FC = () => {
    const location = useLocation();

    if (location.pathname === "/login") return null;

    return (
        <nav className="fixed top-16 left-0 right-0 bg-white border-b border-gray-200 z-20">
            <div className="container mx-auto px-4">
                <div className="flex space-x-8">
                    <Link
                        to="/"
                        className={`py-4 px-1 border-b-2 font-medium text-sm ${
                            location.pathname === "/"
                                ? "border-blue-500 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        Products
                    </Link>
                    <Link
                        to="/manage-products"
                        className={`py-4 px-1 border-b-2 font-medium text-sm ${
                            location.pathname === "/manage-products"
                                ? "border-blue-500 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        Manage Products
                    </Link>
                </div>
            </div>
        </nav>
    );
};

const App: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50">
                <LoginForm onLogin={() => setIsLoggedIn(true)} />
            </div>
        );
    }

    return (
        <CartProvider>
            <ProductProvider>
                <Router>
                    <div className="flex">
                        <div className="flex-1">
                            <Header />
                            <Navigation />
                            <main className="pt-24 pb-8">
                                <Routes>
                                    <Route path="/" element={<HomePage />} />
                                    <Route
                                        path="/product/:id"
                                        element={<ProductPage />}
                                    />
                                    <Route
                                        path="/checkout"
                                        element={<CheckoutPage />}
                                    />
                                    <Route
                                        path="/manage-products"
                                        element={<ProductManagementPage />}
                                    />
                                </Routes>
                            </main>
                        </div>
                    </div>
                    <CartDrawer />
                </Router>
            </ProductProvider>
        </CartProvider>
    );
};

export default App;
