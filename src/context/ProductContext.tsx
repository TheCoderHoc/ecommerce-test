import React, { createContext, useContext, useState, useEffect } from "react";
import {
    getProducts,
    addProduct as addProductAPI,
    updateProduct as updateProductAPI,
    deleteProduct as deleteProductAPI,
    type Product,
} from "../data/mockData";

interface ProductContextType {
    products: Product[];
    loading: boolean;
    addProduct: (product: Omit<Product, "id">) => Product;
    updateProduct: (id: number, product: Partial<Product>) => Product | null;
    deleteProduct: (id: number) => boolean;
    refreshProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context)
        throw new Error("useProducts must be used within a ProductProvider");
    return context;
};

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const refreshProducts = () => {
        setLoading(true);
        const fetchedProducts = getProducts();
        setProducts(fetchedProducts);
        setLoading(false);
    };

    useEffect(() => {
        refreshProducts();
    }, []);

    const addProduct = (product: Omit<Product, "id">) => {
        const newProduct = addProductAPI(product);
        refreshProducts();
        return newProduct;
    };

    const updateProduct = (id: number, product: Partial<Product>) => {
        const updated = updateProductAPI(id, product);
        refreshProducts();
        return updated;
    };

    const deleteProduct = (id: number) => {
        const result = deleteProductAPI(id);
        if (result) {
            refreshProducts();
        }
        return result;
    };

    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                addProduct,
                updateProduct,
                deleteProduct,
                refreshProducts,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};
