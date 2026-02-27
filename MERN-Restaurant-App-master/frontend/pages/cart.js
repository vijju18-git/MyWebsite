import { useSelector, useDispatch } from "react-redux";
import { increase, decrease, remove } from "../redux/slices/cartSlice";
import Link from "next/link";

export default function Cart() {
  const { cart } = useSelector(state => state);
  const dispatch = useDispatch();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "40px", color: "white" }}>
      {cart.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <>
          {cart.map(item => (
            <div
              key={item._id}
              style={{ background: "#1e293b", padding: "20px", marginBottom: "20px" }}
            >
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button onClick={() => dispatch(decrease(item._id))}>-</button>
              <span style={{ margin: "0 10px" }}>{item.quantity}</span>
              <button onClick={() => dispatch(increase(item._id))}>+</button>

              <button
                onClick={() => dispatch(remove(item._id))}
                style={{ marginLeft: "20px", color: "red" }}
              >
                Delete
              </button>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>

          <Link href="/order">
            <button style={{ background: "green", padding: "10px", marginTop: "20px" }}>
              Order Now
            </button>
          </Link>
        </>
      )}
    </div>
  );
}