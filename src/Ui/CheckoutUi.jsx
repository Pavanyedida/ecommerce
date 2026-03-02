import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} from "../Slices/CartSlice";
import { useNavigate } from "react-router-dom";
import "./CheckoutUi.css";

const CheckoutUi = () => {
  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    alert("Order Placed Successfully 🎉");
    dispatch(clearCart());
    navigate("/products");
  };

  return (
    <div className="checkout-wrapper">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <>
          <div className="checkout-list">
            {cart.map((item) => (
              <div className="checkout-card" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div className="checkout-info">
                  <h3>{item.title}</h3>
                  <p>₹ {item.price}</p>

                  <div className="qty-controls">
                    <button
                      onClick={() => dispatch(decreaseQty(item.id))}
                    >
                      –
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(increaseQty(item.id))}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="checkout-summary">
            <h2>Total: ₹ {totalPrice}</h2>
            <button className="place-order" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CheckoutUi;