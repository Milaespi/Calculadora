import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [operation, setOperation] = useState("");

  const handleClick = (value) => {
    setDisplay(display + value);

    // Convertir los signos a palabras para mostrar en pantalla
    let translated = operation;
    if (value === "+") translated += " más ";
    else if (value === "-") translated += " menos ";
    else if (value === "x") translated += " por ";
    else if (value === "/") translated += " dividido ";
    else translated += value;

    setOperation(translated);
  };

  const clearDisplay = () => {
    setDisplay("");
    setOperation("");
  };

  const calculate = async () => {
    try {
      const operators = ["+", "-", "x", "/"];
      let selectedOp = operators.find((op) => display.includes(op));

      if (!selectedOp) {
        setDisplay("Error");
        return;
      }

      // Separar los números ingresados
      const [a, b] = display.split(selectedOp).map(Number);

      // Determinar el tipo de operación
      let op;
      if (selectedOp === "+") op = "add";
      if (selectedOp === "-") op = "sub";
      if (selectedOp === "x") op = "mul";
      if (selectedOp === "/") op = "div";

      // Enviar los datos al backend
      const response = await fetch("http://localhost:4000/api/calcular", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a, b, op }),
      });

      const data = await response.json();

      // Mostrar resultado
      setDisplay(data.result.toString());
      setOperation(`${a} ${selectedOp} ${b} = ${data.result}`);
    } catch (error) {
      console.error("Error en cálculo:", error);
      setDisplay("Error");
    }
  };

  return (
    <div className="calculator">
      <h2>Calculadora</h2>
      <div className="screen">{operation || "0"}</div>

      <div className="buttons">
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("x")}>x</button>

        <button onClick={clearDisplay}>C</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick("/")}>/</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;
