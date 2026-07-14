import { Link } from "react-router-dom"
import NavBar from "./NavBar"

function Header() {
    return (
        <header className="navbar">
            <div className="navbar-brand">
                <Link to="/">BTUFLIX</Link>
            </div>
            <NavBar />
        </header>
    )
}

export default Header
