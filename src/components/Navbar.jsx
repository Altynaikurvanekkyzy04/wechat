import { logout } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Групповой чат</span>
      <button className="btn btn-outline-light" onClick={handleLogout}>
        Выйти
      </button>
    </nav>
  );
}
