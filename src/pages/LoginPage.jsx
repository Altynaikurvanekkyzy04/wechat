import { useState } from "react";
import { googleLogin } from "../firebase";
import { createUser, getUserByUid } from "../api/usersApi";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (loading) return; 
    setLoading(true);

    try {
      const user = await googleLogin();

      const userData = {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
        createdAt: new Date().toISOString()
      };

      localStorage.setItem("uid", user.uid);
      localStorage.setItem("name", user.displayName);
      localStorage.setItem("avatar", user.photoURL);

      const existingUser = await getUserByUid(user.uid);
      if (!existingUser) {
        await createUser(userData);
      }

      navigate("/chat");
    } catch (error) {
      console.error("Ошибка входа:", error.code);
      alert("Вход отменён или заблокирован браузером");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center bg-light">
  <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px" }}>
    
    <div className="text-center mb-4">
      <h3 className="fw-bold">Групповой чат</h3>
      <p className="text-muted mb-0">
        Войдите, чтобы начать общение
      </p>
    </div>

    <button
      className="btn btn-outline-danger btn-lg w-100 d-flex align-items-center justify-content-center gap-2"
      onClick={handleLogin}
      disabled={loading}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm"></span>
          Вход...
        </>
      ) : (
        <>
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            width="20"
          />
          Войти через Google
        </>
      )}
    </button>

    <hr className="my-4" />

    <p className="text-center text-muted small mb-0">
      Используется Google Authentication
    </p>
  </div>
</div>

  );
}
