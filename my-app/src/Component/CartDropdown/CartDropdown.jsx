import React from "react";
import "./CartDropdown.css";

const CartDropdown = ({ cartItems, removeItem }) => {
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="cart-dropdown">
        <div className="cart-content">
            {cartItems.length === 0 ? (
            <p>Your cart is empty</p>
            ) : (
            <>
                <ul>
                {cartItems.map((item) => (
                    <li key={item.id} className="cart-item">
                    <span>{item.name}</span>
                    <div>
                        <span>${item.price}</span>
                        <button
                        onClick={() => removeItem(item.id)}
                        className="remove-btn"
                        >
                        ✕
                        </button>
                    </div>
                    </li>
                ))}
                </ul>
                <div className="cart-total">Total: ${total}</div>
            </>
            )}
        </div>
        </div>
    );
};

export default CartDropdown;
