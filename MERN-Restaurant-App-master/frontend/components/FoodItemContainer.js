import { useDispatch } from "react-redux";
import { add } from "../redux/slices/cartSlice";

export default function FoodItemContainer({ foods }) {
  const dispatch = useDispatch();

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
      {foods.map((food) => (
        <div
          key={food._id}
          style={{
            background: "#1e293b",
            padding: "15px",
            width: "250px",
            borderRadius: "10px",
            color: "white",
          }}
        >
          <img
            src={food.image}
            alt={food.name}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h3>{food.name}</h3>
          <p>₹{food.price}</p>

          <button
            onClick={() => dispatch(add(food))}
            style={{
              background: "green",
              padding: "8px",
              borderRadius: "5px",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}