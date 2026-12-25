import './Navbar.css'
import logo from '../assets/logo.png'
import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <header className="navbar">
            <NavLink className="brand" to="/">
                <img src={logo} alt="Sideline" />
            </NavLink>

            <nav className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/rankings">Rankings</NavLink>
                <NavLink to="/coverage">Coverage</NavLink>
                <NavLink to="/team">Media Team</NavLink>
            </nav>
        </header>
    )
}

export default Navbar