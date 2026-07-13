import { useEffect, useState } from 'react';
import './Styles/Products.css';

function Products() {
    const [productData, setProductData] = useState([]);  
    const [currentPage, setCurrentPage] = useState(1); 
    const [productsPerPage] = useState(10); 
    const [totalProducts, setTotalProducts] = useState(0); 
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    `http://localhost:5000/api/products?page=${currentPage}&limit=${productsPerPage}`
                );
                const data = await response.json();

                // Check if API returned the expected structure
                if (Array.isArray(data.products)) {
                    setProductData(data.products);
                    setTotalProducts(data.total || data.products.length);
                } else {
                    setProductData([]);
                    setTotalProducts(0);
                    console.warn('Unexpected API response format:', data);
                }

                setError('');
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to fetch products.');
                setProductData([]);
                setTotalProducts(0);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [currentPage, productsPerPage]);

    const totalPages = Math.ceil(totalProducts / productsPerPage);

    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    return (
        <div className="products-container">
            <header>
                <h1 className="products-title">Product Management</h1>
                <p>Manage and review all available products in your store.</p>
            </header>

            <div className="products-search">
                <input
                    type="text"
                    placeholder="Search by Name or Category"
                    // Future search functionality
                />
            </div>

            {loading && <div>Loading...</div>}
            {error && <div className="error">{error}</div>}

            <div className="pagination-controls">
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                    Previous
                </button>

                <span>{`Page ${currentPage} of ${totalPages}`}</span>

                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                    Next
                </button>
            </div>

            {!loading && productData.length > 0 && (
                <>
                    <table className="products-table">
                        <thead>
                            <tr>
                                <th>Product ID</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                {/* <th>Stock Status</th> */}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productData.map(product => (
                                <tr key={product.id}>
                                    <td>{product.productId || product.id}</td>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{`$${product.price}`}</td>
                                    {/* <td>{product.stock ? 'In Stock' : 'Out of Stock'}</td> */}
                                    <td>
                                        <button className="view-btn">View</button>
                                        <button className="edit-btn">Edit</button>
                                        <button className="delete-btn">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}

            {!loading && productData.length === 0 && !error && (
                <div>No products found.</div>
            )}
        </div>
    );
}

export default Products;
