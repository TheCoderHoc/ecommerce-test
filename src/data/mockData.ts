
export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image?: string;
}

export const initialProducts: Product[] = [
    {
        id: 1,
        name: "Laptop",
        description: "High performance laptop",
        price: 999,
        category: "Electronics",
        image: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/31/0319204/1.jpg?3590",
    },
    {
        id: 2,
        name: "T-Shirt",
        description: "Cotton t-shirt",
        price: 20,
        category: "Clothing",
        image: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/7509651/1.jpg?5574",
    },
    {
        id: 3,
        name: "Coffee Mug",
        description: "Ceramic coffee mug",
        price: 10,
        category: "Home",
        image: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/98/5310472/1.jpg?3534",
    },
];

export const getProducts = (): Product[] => {
    const stored = localStorage.getItem("products");
    return stored ? JSON.parse(stored) : initialProducts;
};

export const saveProducts = (products: Product[]) => {
    localStorage.setItem("products", JSON.stringify(products));
};

export const addProduct = (product: Omit<Product, "id">): Product => {
    const products = getProducts();
    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    const newProduct = { ...product, id: newId };
    const updatedProducts = [...products, newProduct];
    saveProducts(updatedProducts);
    return newProduct;
};

export const updateProduct = (
    id: number,
    updatedProduct: Partial<Product>
): Product | null => {
    const products = getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const product = { ...products[index], ...updatedProduct };
    products[index] = product;
    saveProducts(products);
    return product;
};

export const deleteProduct = (id: number): boolean => {
    const products = getProducts();
    const filteredProducts = products.filter((p) => p.id !== id);
    if (filteredProducts.length === products.length) return false;
    saveProducts(filteredProducts);
    return true;
};
