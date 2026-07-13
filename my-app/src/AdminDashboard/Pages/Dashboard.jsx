import React from 'react';
import './Styles/Dashboard.css'; // Make sure to import your CSS

function Dashboard() {
    return (
        <div className="dashboard">
            {/* Header */}
            <header>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p>Overview of key admin statistics and metrics.</p>
            </header>

            {/* Dashboard Stats */}
            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>Total Sales</h3>
                    <p>$25,000</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Users</h3>
                    <p>1,500</p>
                </div>

                <div className="dashboard-card">
                    <h3>Pending Orders</h3>
                    <p>35</p>
                </div>

                <div className="dashboard-card">
                    <h3>New Messages</h3>
                    <p>12</p>
                </div>
            </div>

            {/* Additional stats (optional) */}
            <div className="dashboard-summary">
                <div className="summary-item">
                    <h4>Recent Activity</h4>
                    <ul>
                        <li>New product added: 'Glow Serum'</li>
                        <li>Order #1243 shipped</li>
                        <li>Account updated for User #4521</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;