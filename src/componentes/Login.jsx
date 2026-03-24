import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../servicios/api";
import "./Login.css";

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await API.post("/usuario/login", form);
      
      // Guardar token
      localStorage.setItem("token", response.data.token);
      
      // Mostrar notificación de éxito
      showNotification('✅ ¡Login exitoso! Redirigiendo...', 'success');
      
      // Redirigir al formulario de pedidos después de 1.5 segundos
      setTimeout(() => {
        navigate("/pedidos");
      }, 1500);
      
    } catch (error) {
      console.error("Error en login:", error);
      
      let errorMessage = "Error al iniciar sesión";
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      showNotification(`❌ ${errorMessage}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Función para notificaciones (misma que en PedidoForm)
  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  };

  return (
    <div className="login-container">
      {/* Fondo con partículas decorativas */}
      <div className="login-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="login-card">
        {/* Logo o ícono animado */}
        <div className="login-header">
          <div className="logo-animation">
            <svg className="animated-logo" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" 
                    fill="currentColor"/>
            </svg>
          </div>
          <h2 className="login-title">Bienvenido de nuevo</h2>
          <p className="login-subtitle">Inicia sesión para gestionar tus pedidos</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Campo de usuario */}
          <div className="input-group">
            <label className="input-label">
              Usuario
              <span className="required">*</span>
            </label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                required
                placeholder="Ingresa tu usuario"
                className="login-input"
                autoComplete="username"
              />
            </div>
          </div>

          {/* Campo de contraseña */}
          <div className="input-group">
            <label className="input-label">
              Contraseña
              <span className="required">*</span>
            </label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Ingresa tu contraseña"
                className="login-input"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {/* Opciones adicionales */}
          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" className="remember-checkbox" />
              <span>Recordarme</span>
            </label>
            <Link to="/forgot-password" className="forgot-password">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          {/* Botón de login */}
          <button
            type="submit"
            disabled={loading}
            className={`login-button ${loading ? 'loading' : ''}`}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Iniciando sesión...
              </>
            ) : (
              <>
                <span className="button-icon">🔑</span>
                Iniciar Sesión
              </>
            )}
          </button>

          {/* Enlace a registro */}
          <div className="register-link">
            ¿No tienes una cuenta?{' '}
            <Link to="/register" className="register-button">
              Regístrate aquí
            </Link>
          </div>
        </form>

        {/* Decoración adicional */}
        <div className="login-footer">
          <p>© 2026 Sistema de Pedidos</p>
        </div>
      </div>
    </div>
  );
}

export default Login;