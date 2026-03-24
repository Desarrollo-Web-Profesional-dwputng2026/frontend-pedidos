import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../servicios/api";
import "./Login.css"; // Reutilizamos los mismos estilos

function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (form.password !== form.confirmPassword) {
      showNotification('❌ Las contraseñas no coinciden', 'error');
      return false;
    }
    if (form.password.length < 6) {
      showNotification('❌ La contraseña debe tener al menos 6 caracteres', 'error');
      return false;
    }
    if (form.username.length < 3) {
      showNotification('❌ El usuario debe tener al menos 3 caracteres', 'error');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);

    try {
      const response = await API.post("/usuario/signup", {
        username: form.username,
        password: form.password
      });
      
      showNotification('✅ ¡Usuario creado exitosamente! Redirigiendo al login...', 'success');
      
      // Redirigir al login después de 2 segundos
      setTimeout(() => {
        navigate("/login");
      }, 2000);
      
    } catch (error) {
      console.error("Error en registro:", error);
      
      let errorMessage = "Error al crear usuario";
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

  // Función para notificaciones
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
      {/* Partículas decorativas */}
      <div className="login-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="logo-animation">
            <svg className="animated-logo" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" 
                    fill="currentColor"/>
            </svg>
          </div>
          <h2 className="login-title">Crear nueva cuenta</h2>
          <p className="login-subtitle">Regístrate para empezar a gestionar pedidos</p>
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
                placeholder="Elige un nombre de usuario"
                className="login-input"
                autoComplete="username"
                minLength="3"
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
                placeholder="Mínimo 6 caracteres"
                className="login-input"
                autoComplete="new-password"
                minLength="6"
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

          {/* Confirmar contraseña */}
          <div className="input-group">
            <label className="input-label">
              Confirmar Contraseña
              <span className="required">*</span>
            </label>
            <div className="input-wrapper">
              <span className="input-icon">✓</span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Repite tu contraseña"
                className="login-input"
                autoComplete="new-password"
                minLength="6"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {/* Requisitos de contraseña */}
          <div className="password-requirements">
            <p className={`requirement ${form.password.length >= 6 ? 'valid' : ''}`}>
              ✓ Mínimo 6 caracteres
            </p>
            <p className={`requirement ${form.password && form.password === form.confirmPassword ? 'valid' : ''}`}>
              ✓ Contraseñas coinciden
            </p>
          </div>

          {/* Botón de registro */}
          <button
            type="submit"
            disabled={loading}
            className={`login-button ${loading ? 'loading' : ''}`}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Creando cuenta...
              </>
            ) : (
              <>
                <span className="button-icon">✨</span>
                Registrarse
              </>
            )}
          </button>

          {/* Enlace a login */}
          <div className="register-link">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="register-button">
              Inicia sesión aquí
            </Link>
          </div>
        </form>

        <div className="login-footer">
          <p>© 2026 Sistema de Pedidos</p>
        </div>
      </div>
    </div>
  );
}

export default Register;