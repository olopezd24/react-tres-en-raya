import { useState } from "react";

const Celda = (props) => {
    const [valor, setValor] = useState(" ");

    const boton = () => {
        setValor(valor => {
            if (valor === " ") {
                return "X";
            } else if (valor === "X") {
                return "O";
            } else {
                return " ";
            }
        });
    }
        return <button className="celda" onClick={boton}>{valor}</button>
};

export default Celda;
