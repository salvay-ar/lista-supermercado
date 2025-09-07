import { useState } from "react";
import "./App.css";
import Navbar from './Navbar.jsx'

import { Outlet } from "react-router-dom";

function App() {
  const categorias = [
    "Categoria",
    "Librería",
    "Ropa",
    "Muebles",
    "Limpieza",
    "Alimentos",
    "Higiene",
    "Belleza",
  ];
  const [lista, setLista] = useState([]);
  const [idActual, setIdActual] = useState(1);

   // Eliminar Producto
  const handleEliminar = (e, id) => {
    e.preventDefault();

    const listaNueva = lista.filter((producto) => producto.id !== id);

    setLista(listaNueva); // Se reemplaza la lista por una donde no exista un producto con el id del producto eliminaado.
  };

  const handleComprar = (e, id) => {
    e.preventDefault();

    const listaNueva = lista.map((producto) =>
      producto.id === id ? { ...producto, comprado: true } : producto
    );

    setLista(listaNueva);
    console.log(listaNueva);
  }

 return (
  <>
  <Navbar></Navbar>
  <Outlet context= {{lista, setLista, idActual, setIdActual, categorias, handleComprar, handleEliminar}}/>
  </>
 )
}

export default App;
