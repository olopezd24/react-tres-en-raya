import { useState } from "react";
import Celda from "./Celda";
import './App.css'

function App() {

  const [celdas, setCeldas] = useState([" ", " ", " ", " ", " ", " ", " ", " ", " "]);

  const celdaPulsada = (posicion) => {
    setCeldas(celdasAnteriores => {
      const nuevasCeldas = celdasAnteriores.concat();
      if (nuevasCeldas[posicion] === " ") {
        nuevasCeldas[posicion] = "X";
      } else if (nuevasCeldas[posicion] === "X") {
        nuevasCeldas[posicion] = "O";
      } else {
        nuevasCeldas[posicion] = " ";
      }
      return nuevasCeldas;
    });
  }

  let jugador = "";
  
  const comprobarLinea = (a, b, c) => {
    if (celdas[a] !== " " && celdas[a] === celdas[b] && celdas[a] === celdas[c]) {
      jugador = celdas[a];
    }
  }

  comprobarLinea(0,1,2);
  comprobarLinea(0,3,6);
  comprobarLinea(0,4,8);
  comprobarLinea(1,4,7);
  comprobarLinea(2,4,6);
  comprobarLinea(2,5,8);
  comprobarLinea(3,4,5);
  comprobarLinea(6,7,8);
  
  return <div>
    {jugador !== "" && <h1>LAS {jugador} HAN GANADO</h1>}
    <div className="cuadricula">
        <Celda valor={celdas[0]} onClick={() => celdaPulsada(0)} />
        <Celda valor={celdas[1]} onClick={() => celdaPulsada(1)} />
        <Celda valor={celdas[2]} onClick={() => celdaPulsada(2)} />
        <Celda valor={celdas[3]} onClick={() => celdaPulsada(3)} />
        <Celda valor={celdas[4]} onClick={() => celdaPulsada(4)} />
        <Celda valor={celdas[5]} onClick={() => celdaPulsada(5)} />
        <Celda valor={celdas[6]} onClick={() => celdaPulsada(6)} />
        <Celda valor={celdas[7]} onClick={() => celdaPulsada(7)} />
        <Celda valor={celdas[8]} onClick={() => celdaPulsada(8)} />
    </div>
  </div>
};

export default App;