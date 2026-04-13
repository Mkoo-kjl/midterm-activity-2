import { useState } from 'react'

function Calculator() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState("");

  const calculate = (operation) => {
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);

    if (isNaN(num1) || isNaN(num2)) {
      setResult("Enter valid numbers");
      return;
    }

    let res;

    switch (operation) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "*":
        res = num1 * num2;
        break;
      case "/":
        res = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
        break;
      default:
        res = "";
    }

    setResult(res);
  };

  return (
    <div>
      <div>
        <label>Enter 1st #</label>
        <input
          type="number"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
        />
      </div>

      <div>
        <label>Enter 2nd #</label>
        <input
          type="number"
          value={second}
          onChange={(e) => setSecond(e.target.value)}
        />
      </div>
      <br></br>
      <div>
        <button onClick={() => calculate("*")}>*</button>
        <button onClick={() => calculate("/")}>/</button> <br></br>
        <button onClick={() => calculate("+")}>+</button>
        <button onClick={() => calculate("-")}>-</button>
      </div>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default Calculator;
