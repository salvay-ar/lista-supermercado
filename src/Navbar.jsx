import { NavLink } from "react-router-dom";

function Navbar () {
    return (
       <>
       <nav>
       <NavLink to= "/pendientes">Pendientes</NavLink>
       <NavLink to= "/comprados">Comprados</NavLink>
       </nav>
       </>

    )
}
export default Navbar