import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { add } from "../redux/slices/cartSlice";

export default function Explore() {
  const [foods, setFoods] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchFoods = async () => {
      const res = await axios.get("http://localhost:5000/api/food");
      setFoods(res.data.foods);
    };
    fetchFoods();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🍽️ Ammu</h1>
      <p style={styles.subtitle}>Delicious Food Delivered</p>

      <div style={styles.grid}>
        {foods.map((food) => (
          <div key={food._id} style={styles.card}>
            <img src={food.image} alt={food.name} style={styles.image} />

            <div style={styles.cardContent}>
              <h3 style={styles.foodName}>{food.name}</h3>
              <p style={styles.price}>₹{food.price}</p>

              <button
                style={styles.button}
                onClick={() => dispatch(add(food))}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px 20px",
    background:
      "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
  },

  title: {
    textAlign: "center",
    color: "#ff6b35",
    fontSize: "40px",
    marginBottom: "5px",
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },

  card: {
    background: "white",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },

  cardContent: {
    padding: "15px",
  },

  foodName: {
    margin: "0 0 8px",
    fontWeight: "600",
  },

  price: {
    color: "#ff6b35",
    fontWeight: "bold",
    marginBottom: "12px",
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#ff6b35",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
};