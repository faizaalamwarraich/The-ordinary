import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";

// Public Components
import AuthModal from "./Component/AuthModal/AuthModal";
import Footer from "./Component/Footer/Footer";
import { Navbar } from "./Component/Navbar/Navbar";
import About from "./Pages/About";
import Home from "./Pages/Home";
import ProductDetail from "./Pages/ProductDetail";
import Products from "./Pages/Products";

// Admin Components
import AdminLayout from "./AdminDashboard/AdminLayout";
import Dashboard from "./AdminDashboard/Pages/Dashboard";
import Orders from "./AdminDashboard/Pages/Orders";
import ProductsAdmin from "./AdminDashboard/Pages/Products";
import Users from "./AdminDashboard/Pages/Users";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
        <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
        <Route path="/:category" element={<><Navbar /><Products /><Footer /></>} />
        <Route path="/products/:category/:productName" element={<><Navbar /><ProductDetail /><Footer /></>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
      <AuthModal />
    </Router>
  );
}

export default App;