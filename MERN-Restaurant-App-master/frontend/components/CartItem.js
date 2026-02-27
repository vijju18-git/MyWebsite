import { useDispatch } from "react-redux";
import { increase, decrease, remove } from "../redux/slices/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between items-center bg-gray-800 p-4 rounded-lg m-2 text-white">

      <img src={item.image} width="80" alt={item.name} />

      <div>
        <h3>{item.name}</h3>
        <p>Rs. {item.price}</p>

        <div style={{ marginTop: "10px" }}>
          <button onClick={() => dispatch(decrease(item._id))}> - </button>

          <span style={{ margin: "0 10px" }}>
            {item.quantity}
          </span>

          <button onClick={() => dispatch(increase(item._id))}> + </button>
        </div>
      </div>

      <button onClick={() => dispatch(remove(item._id))}>
        🗑
      </button>

    </div>
  );
};

export default CartItem;