import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Sidebar.css";

// Example image imports
import sidebarIcon from "../Assets/sidebar-icon.png";
import dashboardIcon from "../Assets/dashboard-icon.png";
import productsIcon from "../Assets/products-icon.png";
import ordersIcon from "../Assets/orders-icon.png";
import usersIcon from "../Assets/users-icon.png";

function Sidebar() {
    const location = useLocation(); // Get current route
    const [isOpen, setIsOpen] = useState(true); // Toggle sidebar

    return (
        <div className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
            {/* Toggle Button */}
            <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
                <img src={sidebarIcon} alt="Sidebar"/>
            </button>

            {/* <h2 className="sidebar-title">{isOpen ? "Admin Panel" : ""}</h2> */}

            <nav className="nav-links">
                <Link to="/admin" className={location.pathname === "/admin" ? "active" : ""}>
                    <img src={dashboardIcon} alt="Dashboard" className="nav-icon" />
                    {isOpen && <span>Dashboard</span>}
                </Link>
                <Link to="/admin/products" className={location.pathname === "/admin/products" ? "active" : ""}>
                    <img src={productsIcon} alt="Products" className="nav-icon" />
                    {isOpen && <span>Products</span>}
                </Link>
                <Link to="/admin/orders" className={location.pathname === "/admin/orders" ? "active" : ""}>
                    <img src={ordersIcon} alt="Orders" className="nav-icon" />
                    {isOpen && <span>Orders</span>}
                </Link>
                <Link to="/admin/users" className={location.pathname === "/admin/users" ? "active" : ""}>
                    <img src={usersIcon} alt="Users" className="nav-icon" />
                    {isOpen && <span>Users</span>}
                </Link>
            </nav>
        </div>
    );
}

export default Sidebar;
