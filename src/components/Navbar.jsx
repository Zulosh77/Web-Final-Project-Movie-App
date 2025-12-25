import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Home
      </NavLink>

      <NavLink 
        to="/search" 
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Search
      </NavLink>

      <NavLink 
        to="/favorites" 
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Favourites
      </NavLink>
    </nav>
  );
}
