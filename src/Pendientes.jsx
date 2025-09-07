import { useOutletContext } from "react-router-dom";
import { useState } from "react";
import Item from "./Item";
import Navbar from './Navbar.jsx'
import "./App.css";
function Pendientes() {

  const { lista, setLista, idActual, setIdActual, categorias, handleComprar, handleEliminar } = useOutletContext();

  const [producto, setProducto] = useState({
    nombre: "",
    precio: "",
    categoria: "",
    comprado: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProducto({
      ...producto,
      id: idActual,
      [name]: value, // A la key "[]" con el nombre del input se le atribuye el valor del input que llamó al onChange.
    });
  };

  const crearProducto = (e) => {
    e.preventDefault();

    setLista([...lista, producto]); // "..." Copia el arreglo.
    setIdActual(idActual + 1);
    console.log([...lista, producto]);
  };


  return (
    <>
      <Navbar />

      <h2>Anotá tus productos acá</h2>
      <form onSubmit={crearProducto}>
        <input
          type="text"
          name="nombre"
          onChange={handleChange}
          placeholder="Nombre:..."
          required
        ></input>

        <input
          type="number"
          name="precio"
          onChange={handleChange}
          placeholder="Precio:..."
          required
        ></input>

        <select name="categoria" onChange={handleChange}>
          {categorias.map((categoria, index) => (
            <option key={index} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
        <button type="submit">Añadir</button>
      </form>

      <h2>Tus productos pendientes:</h2>

      {lista
        .filter((producto) => producto.comprado === false)
        .map((producto) => (
          <Item
            key={producto.id}
            producto={producto}
            comprar={handleComprar}
            eliminar={handleEliminar}
          />
        ))}
    </>
  );
}

export default Pendientes;
