import { NavLink } from "react-router-dom"

const links = [
    { to: "/", label: "Movies", end: true },
    { to: "/tv", label: "TV Shows" },
    { to: "/favorites", label: "Favorites" },
]

function NavBar() {
    return (
        <nav className="navbar-links" aria-label="Main navigation">
            {links.map(({ to, label, end }) => (
                <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                        isActive ? "nav-link nav-link-active" : "nav-link"
                    }
                >
                    {label}
                </NavLink>
            ))}
        </nav>
    )
}

export default NavBar
