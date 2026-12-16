const Celda = (props) => {
    return <button className="celda" onClick={props.onClick}>{props.valor}</button>
};

export default Celda;
