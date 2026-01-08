import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  // Personal Information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Hobbies
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Heading background color
  const headingColor = "lightblue";

  // Generate list using FOR loop
  let hobbyListFor = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListFor.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  // Button click function
  function showEnthusiasm() {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";
    document.getElementById("mainHeading").style.backgroundColor =
      headingColor;
  }

  return (
    <div className="container mt-4">
      {/* Heading */}
      <h1 id="mainHeading" className="text-center p-3">
        My Personal Info & Hobbies
      </h1>

      {/* Bootstrap Card */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Personal Information</h5>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Age:</strong> {age}</p>
          <p><strong>Student:</strong> {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies using for loop */}
      <h4>Hobbies (Using for loop)</h4>
      <ul>
        {hobbyListFor}
      </ul>

      {/* Hobbies using map */}
      <h4>Hobbies (Using map)</h4>
      <ul>
        {favoriteHobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      {/* Button */}
      <button className="btn btn-primary mt-3" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>

      {/* Message */}
      <p id="message" className="mt-3">
        Click the button to see my enthusiasm!
      </p>
    </div>
  );
}

export default App;
