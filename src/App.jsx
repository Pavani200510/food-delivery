import { useState } from "react";

const foodItems = [
  { id: 1, name: "Biryani", price: 180 },
  { id: 2, name: "Pizza", price: 250 },
  { id: 3, name: "Burger", price: 120 },
  { id: 4, name: "Dosa", price: 80 },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🍕 Food Delivery</h1>

      <h2>Menu</h2>
      {foodItems.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <span>{item.name} - ₹{item.price}</span>
          <button 
            onClick={() => addToCart(item)} 
            style={{ marginLeft: "10px", padding: "5px 10px" }}
          >
            Add to Cart
          </button>
        </div>
      ))}

      <hr />

      <h2>🛒 Cart ({cart.length} items)</h2>
      {cart.length === 0 ? (
        <p>Cart empty</p>
      ) : (
        <>
          {cart.map((item, idx) => (
            <div key={idx}>{item.name} - ₹{item.price}</div>
          ))}
          <h3>total:{total}</h3>
          </>
      )}
      </div>
  );
}