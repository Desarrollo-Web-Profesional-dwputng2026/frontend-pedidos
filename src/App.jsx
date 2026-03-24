import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PedidoForm from "./componentes/PedidoForm";
import Login from "./componentes/Login";
import Register from "./componentes/Register";
import "./App.css";

// Componente para proteger rutas
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Rutas privadas */}
          <Route
            path="/pedidos"
            element={
              <PrivateRoute>
                <PedidoForm />
              </PrivateRoute>
            }
          />
          
          {/* Redirección por defecto */}
          <Route path="/" element={<Navigate to="/pedidos" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;