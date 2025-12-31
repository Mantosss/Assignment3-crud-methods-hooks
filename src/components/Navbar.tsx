import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex gap-6 p-4 bg-red-900 text-white">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/stopwatch">Stopwatch</NavLink>
      <NavLink to="/students">Students</NavLink>
      <NavLink to="/large-form">Large Form</NavLink>
    </nav>
  );
};

export default Navbar;
