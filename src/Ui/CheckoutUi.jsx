import React, { useState } from "react";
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

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [upiId, setUpiId] = useState("");

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    if (!name || !address) {
      alert("Please fill delivery details");
      return;
    }

    if (paymentMethod === "card" && !cardNumber) {
      alert("Enter card number");
      return;
    }

    if (paymentMethod === "upi" && !upiId) {
      alert("Enter UPI ID");
      return;
    }

    alert("🎉 Order Placed Successfully!");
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
          {/* PRODUCTS */}
          <div className="checkout-list">
            {cart.map((item) => (
              <div className="checkout-card" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div className="checkout-info">
                  <h3>{item.title}</h3>
                  <p>₹ {item.price}</p>

                  <div className="qty-controls">
                    <button onClick={() => dispatch(decreaseQty(item.id))}>
                      –
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(increaseQty(item.id))}>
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

          {/* DELIVERY DETAILS */}
          <div className="details-box">
            <h2>Delivery Details</h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              placeholder="Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            ></textarea>
          </div>

          {/* PAYMENT SECTION */}
          <div className="payment-box">
            <h2>Payment Method</h2>

            <div className="payment-options">
              <label>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                Credit / Debit Card
              </label>

              <label>
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                UPI
              </label>

              <label>
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                Cash on Delivery
              </label>
            </div>

            {paymentMethod === "card" && (
              <input
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
            )}

            {paymentMethod === "upi" && (
              <input
                type="text"
                placeholder="Enter UPI ID"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            )}
          </div>

          {/* SUMMARY */}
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