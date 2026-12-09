import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="menu">
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/events">Etkinlikler</NavLink>
      {user ? (
        <>
          <NavLink to="/admin">Yönetim</NavLink>
          <div className="menu-oturum">
            <span className="menu-kullanici">{user.name}</span>
            <button
              type="button"
              className="menu-cikis"
              onClick={handleLogout}
            >
              Çıkış
            </button>
          </div>
        </>
      ) : (
        <>
          <NavLink to="/login">Giriş</NavLink>
          <NavLink to="/register">Kayıt</NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;
