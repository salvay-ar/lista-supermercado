import { Link } from "react-router-dom";
import "./App.css";
function Inicio() {
  return (
    <>
      <header>
        <h2>Lista de Compras</h2>
        <p>
          Bienvenido a tu lista de compras. Organizá tus productos de
          manera fácil y rápida, ¡Nunca perdás de vista lo que necesitás!
        </p>
        <Link to="/pendientes">
          <button>Comenzar</button>
        </Link>
      </header>
    </>
  );
}
export default Inicio;
