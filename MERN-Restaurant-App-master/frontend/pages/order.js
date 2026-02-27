import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSnackbar } from "notistack";
import axios from "axios";
import Router from "next/router";
import { clearCart } from "../redux/slices/cartSlice";

export default function Order() {
  const { cart, user } = useSelector((state) => state);
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || !user.user) {
      Router.push("/login");
    }
  }, [user]);

  const totalAmount = cart.reduce(
    (acc, item) => acc + Number(item.price),
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !address) {
      enqueueSnackbar("Fill all fields", { variant: "error" });
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/order/new",
        {
          name,
          email,
          address,
          foodName: cart.map((item) => item.name),
          totalAmount,
        }
      );

      enqueueSnackbar("Order Placed Successfully!", {
        variant: "success",
      });

      dispatch(clearCart());
      Router.push("/thankyou");

    } catch (error) {
      console.log(error);
      enqueueSnackbar("Order Failed", {
        variant: "error",
      });
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>Order Page</h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <>
          <h3>Total Amount: ₹{totalAmount}</h3>

          <form onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              width: "300px",
              gap: "15px",
              marginTop: "20px",
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Your Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              placeholder="Your Address"
              onChange={(e) => setAddress(e.target.value)}
            />

            <button type="submit">
              {loading ? "Placing..." : "Place Order"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}