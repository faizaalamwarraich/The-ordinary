import React, { useState } from 'react';
import './Styles/Orders.css'; // Assuming you have a CSS file for styles

function Orders() {
    // Sample order data
    const orderData = [
        { id: 'ORD123', customer: 'John Doe', date: '2025-04-01', amount: '$250', status: 'Pending' },
        { id: 'ORD124', customer: 'Jane Smith', date: '2025-04-02', amount: '$300', status: 'Shipped' },
        { id: 'ORD125', customer: 'Robert Brown', date: '2025-03-29', amount: '$500', status: 'Delivered' },
        { id: 'ORD126', customer: 'Emily Clark', date: '2025-04-03', amount: '$150', status: 'Pending' },
    ];

    // Search term state for filtering
    const [searchTerm, setSearchTerm] = useState('');

    // Filter orders by search term
    const filteredOrders = orderData.filter(order => 
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="orders-container">
            {/* Header */}
            <header>
                <h1 className="orders-title">Order Management</h1>
                <p>Manage and review customer orders</p>
            </header>

            {/* Search Box */}
            <div className="orders-search">
                <input
                    type="text"
                    placeholder="Search by Order ID or Customer"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Orders Table */}
            <table className="orders-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOrders.map(order => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.customer}</td>
                            <td>{order.date}</td>
                            <td>{order.amount}</td>
                            <td>
                                <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                            </td>
                            <td>
                                <button className="order-view-btn">View</button>
                                <button className="order-edit-btn">Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Orders;
