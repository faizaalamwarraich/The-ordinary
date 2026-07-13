import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import shoppingBag from "../Assets/bag.png";
import chatBot from "../Assets/discord.png";
import logo from "../Assets/logo.png";
import { useAuth } from "../AuthModal/AuthContext";
import CartDropdown from "../CartDropdown/CartDropdown";
import ChatBotDropdown from "../ChatBotDropdown/ChatBotDropdown";
import "./Navbar.css";

export const Navbar = () => {
  const navigate = useNavigate();
  const [menu, setMenu] = useState("home");
  const { setIsAuthOpen, user, logout } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Facial Cleanser", price: 20 },
    { id: 2, name: "Body Lotion", price: 15 },
  ]);

  const handleLoginClick = () => {
    setIsAuthOpen(true);
  };

  const handleLogoutClick = () => {
    logout();
    setIsAuthOpen(false);
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <img src={logo} alt="Website Logo" />
      </div>

      {/* Navigation */}
      <ul className="nav-menu">
        <li onClick={() => { setMenu("home"); navigate("/"); }}>
          Home {menu === "home" && <span className="active-indicator" />}
        </li>
        <li onClick={() => { setMenu("skincare"); navigate("/skincare"); }}>
          Skincare {menu === "skincare" && <span className="active-indicator" />}
        </li>
        <li onClick={() => { setMenu("hair_body"); navigate("/hair_body"); }}>
          Hair & Body {menu === "hair_body" && <span className="active-indicator" />}
        </li>
        <li onClick={() => { setMenu("sets_collections"); navigate("/sets_collections"); }}>
          Sets & Collections {menu === "sets_collections" && <span className="active-indicator" />}
        </li>
        <li onClick={() => { setMenu("about"); navigate("/about"); }}>
          About {menu === "about" && <span className="active-indicator" />}
        </li>
      </ul>

      {/* Login + Cart + Chat */}
      <div className="login-cart-chat">
        <div className="login-logout-wrapper">
          {user ? (
            <>
              <p className="welcome-text">Welcome {user.name.split(" ")[0]}</p>
              <button onClick={handleLogoutClick} className="login-btn">
                Logout
              </button>
            </>
          ) : (
            <button onClick={handleLoginClick} className="login-btn">
              Login
            </button>
          )}
        </div>

        {/* Cart */}
        <div className="cart-wrapper" style={{ position: "relative" }}>
          <img
            src={shoppingBag}
            alt="Shopping Bag"
            onClick={() => setIsCartOpen(!isCartOpen)}
            style={{ cursor: "pointer" }}
          />
          {cartItems.length > 0 && (
            <div className="cart-count">{cartItems.length}</div>
          )}
          {isCartOpen && (
            <CartDropdown cartItems={cartItems} removeItem={removeItem} />
          )}
        </div>

        {/* ChatBot */}
        <div className="chat-wrapper" style={{ position: "relative" }}>
          <img
            src={chatBot}
            alt="Chat Bot"
            className="chat-toggle-icon"
            style={{ height: "24px", cursor: "pointer" }}
            onClick={() => setIsChatOpen(!isChatOpen)}
          />
          {isChatOpen && <ChatBotDropdown />}
        </div>
      </div>
    </div>
  );
};
