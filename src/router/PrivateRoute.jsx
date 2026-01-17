import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const uid = localStorage.getItem("uid");
  return uid ? children : <Navigate to="/" replace />;
}
