import React, { useState } from "react";

function App() {
  // Favorite foods array
  const favoriteFoods = ["Pizza", "Burger", "Pasta", "Ice Cream"];

  // State for message
  const [message, setMessage] = useState(
    "Select a food that you love!"
  );

  // Function to handle button click
  const handleClick = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Favorite Foods</h2>

      <ul>
        {favoriteFoods.map((food, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {food}{" "}
            <button onClick={() => handleClick(food)}>
              Love it ❤️
            </button>
          </li>
        ))}
      </ul>

      <p><strong>{message}</strong></p>
    </div>
  );
}

export default App;
