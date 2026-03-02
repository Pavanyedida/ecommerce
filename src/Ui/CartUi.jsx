import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromCart } from "../Slices/CartSlice";
import "./CartUi.css";

const CartUi = () => {
  const cart = useSelector((state) => state.cart.cart);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 🔐 Protect Route
  if (!user) {
    navigate("/");
  }

  // 🧮 Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-wrapper">
      
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate("/products")}
        className="back-btn"
      >
        ← Back to Products
      </button>

      <h1 className="cart-title">My Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart-container">
          <h2>Your Cart is Empty 🛒</h2>
          <button
            className="continue-shopping-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">
          
          {/* 🛍 Cart Items Section */}
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-image"
                />

                <div className="cart-info">
                  <h3>{item.title}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p className="item-price">
                    ₹ {(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 📦 Order Summary Section */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total Items: {cart.length}</p>
            <h3>Total: ₹ {totalPrice.toFixed(2)}</h3>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default CartUi;