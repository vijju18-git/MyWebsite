import axios from "axios";
import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import FoodItemContainer from "../../components/FoodItemContainer";

export default function SouthIndianPage() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/food");

        const filtered = res.data.foods.filter(
          (food) => food.category === "South Indian"
        );

        setFoods(filtered);
      } catch (error) {
        console.log(error);
      }
    };

    fetchFoods();
  }, []);

  return (
    <Layout>
      <h2 style={{ color: "white", padding: "20px" }}>South Indian Items</h2>
      <FoodItemContainer foods={foods} />
    </Layout>
  );
}