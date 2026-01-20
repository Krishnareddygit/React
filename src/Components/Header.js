import { NavLink } from "react-router";
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = () => {
    return(
    <nav className="navbar bg-danger p-0">

    <div className="container-fluid d-flex">

    <NavLink className="nav-link text-white flex-fill text-center p-3" to="/">Home</NavLink>
    <NavLink className="nav-link text-white flex-fill text-center p-3" to="/about">About</NavLink>
    <NavLink className="nav-link text-white flex-fill text-center p-3" to="/contact">Contact</NavLink>
    <NavLink className="nav-link text-white flex-fill text-center p-3" to="/login">Login</NavLink>
    
    </div>
</nav>


    )
}

export default Header;

