import { useOutletContext } from "react-router-dom";
import Item from "./Item";
import "./App.css";
function Comprados () {

    const {lista, handleComprar, handleEliminar} = useOutletContext();

    return (
      <>
      <h2 className="Comprados">Ya comprados:</h2>

        {lista.filter((producto) => producto.comprado === true).map((producto) => (
          <Item
            key={producto.id}
            producto={producto}
            comprar={handleComprar}
            eliminar={handleEliminar}
          />
        ))}
        </>
    )
}

export default Comprados