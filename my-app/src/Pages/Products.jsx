import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./Styles/Products.css";

// Map route slugs to real DB category names
const categoryMap = {
    skincare: "skincare",
    hair_body: "Hair & Body",
    sets_collections: "Sets & Collections",
    };

    const Products = () => {
    const { category } = useParams();
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);
    const productsPerPage = 8;
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
        try {
            setLoading(true);

            const dbCategory = categoryMap[category]; // ✅ Map URL slug to DB category name
            if (!dbCategory) {
            setProducts([]);
            setTotalProducts(0);
            return;
            }

            const response = await fetch(
            `http://localhost:5000/api/products?category=${encodeURIComponent(dbCategory)}&page=${currentPage}&limit=${productsPerPage}`
            );
            const data = await response.json();
            if (Array.isArray(data.products)) {
            setProducts(data.products);
            setTotalProducts(data.total || 0);
            } else {
            setProducts([]);
            setTotalProducts(0);
            }
        } catch (error) {
            console.error("Failed to fetch products:", error);
            setProducts([]);
            setTotalProducts(0);
        } finally {
            setLoading(false);
        }
        };

        fetchProducts();
    }, [category, currentPage]);

    const totalPages = Math.ceil(totalProducts / productsPerPage);

    return (
        <div className="product-container">
        <h2 className="category-title">{categoryMap[category] || "Unknown Category"}</h2>

        {loading ? (
            <div className="loading-message">Loading products...</div>
        ) : (
            <>
            <div className="product-grid">
                {products.map((product) => (
                <Link
                    to={`/products/${category}/${encodeURIComponent(product.name)}`}
                    key={product._id}
                    className="product-card"
                >
                    <img src={product.image_url} alt={product.name} />
                    <h3>{product.name}</h3>
                    <span>${product.price}</span>
                    <button className="buy-btn">Add to Cart</button>
                </Link>
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                >
                    Previous
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
                </div>
            )}

            {products.length === 0 && (
                <div className="no-products-message">No products found for this category.</div>
            )}
            </>
        )}
        </div>
    );
};

export default Products;
