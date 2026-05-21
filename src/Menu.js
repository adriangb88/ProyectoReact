
import { useContext } from "react";
import { Link } from "react-router-dom";
import Gestion from "./components/main/Gestion";

function Menu(props) {
    
    return(
        <div>
            <nav>
                <ul>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/incidencias">Ver incidencias</Link></li>
                    <li><Link to="/registrar">Registrar incidencias</Link></li>
                </ul>

                {props.usuarioLogin.rol.nombre_rol=== "admin" ?
                 <Link to="/gestion">Gestion de los usuarios</Link>
                    :
                    null}
            </nav>
        </div>
    );
}

export default Menu;

