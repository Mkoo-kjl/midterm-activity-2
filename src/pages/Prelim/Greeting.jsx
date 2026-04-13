import { useState } from "react";

const Greeting = () => {
  const [name, setName] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);

  const buttonClick = () => {
    setShowGreeting(true);
  };

  return (
    <div>
      <h1>Greeting Message</h1>

      <label>Enter Name: </label>
      <input
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setShowGreeting(false);
        }}
        placeholder="Enter your name"
      />
    <br></br>
      <button onClick={buttonClick}>
        Show Greeting
      </button>
        <h2>Good morning, </h2>
      {showGreeting && <h2>{name}!</h2>}
    
    </div>
  );
};

export default Greeting;
