import React, { useState } from 'react';
import './Styles/Users.css'; // Assuming you have a CSS file for styling

function Users() {
    // Sample user data
    const userData = [
        { id: 'USR001', name: 'John Doe', email: 'john@example.com', registrationDate: '2025-04-01', role: 'Admin' },
        { id: 'USR002', name: 'Jane Smith', email: 'jane@example.com', registrationDate: '2025-03-20', role: 'Customer' },
        { id: 'USR003', name: 'Alice Johnson', email: 'alice@example.com', registrationDate: '2025-02-10', role: 'Seller' },
        { id: 'USR004', name: 'Robert Brown', email: 'robert@example.com', registrationDate: '2025-04-05', role: 'Customer' },
    ];

    // Search term state for filtering
    const [searchTerm, setSearchTerm] = useState('');

    // Filter users by search term
    const filteredUsers = userData.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="users-container">
            {/* Header */}
            <header>
                <h1 className="users-title">User Management</h1>
                <p>Manage and review user accounts.</p>
            </header>

            {/* Search Box */}
            <div className="users-search">
                <input
                    type="text"
                    placeholder="Search by Name or Email"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Users Table */}
            <table className="users-table">
                <thead>
                    <tr>
                        <th>User ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Registration Date</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.registrationDate}</td>
                            <td>{user.role}</td>
                            <td>
                                <button className="user-view-btn">View</button>
                                <button className="user-edit-btn">Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Users;
