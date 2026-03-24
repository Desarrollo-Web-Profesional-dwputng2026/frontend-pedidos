import { useState } from "react";
import API from "../servicios/api";
import "./PedidoForm.css";

function PedidoForm() {
    const [form, setForm] = useState({
        nombre: "",
        telefono: "",
        fecha_solicitud: "",
        fecha_envio: "",
        total: "",
        pagado: [],
        comentario: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handlePagadoChange = (e) => {
        const { value, checked } = e.target;

        if (checked) {
            setForm({
                ...form,
                pagado: [...form.pagado, value]
            });
        } else {
            setForm({
                ...form,
                pagado: form.pagado.filter((metodo) => metodo !== value)
            });
        }
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 👇 Agrega esto para depurar
    console.log("📤 Enviando datos al backend:", form);
    console.log("🔑 Token:", localStorage.getItem("token"));
    
    try {
        setLoading(true);
        
        // 👇 SOLO UNA PETICIÓN, la correcta
        const response = await API.post("/pedidos", form);
        
        console.log("✅ Respuesta del servidor:", response.data);
        showNotification('✅ Pedido guardado correctamente', 'success');
        
        // Resetear formulario
        setForm({
            nombre: "",
            telefono: "",
            fecha_solicitud: "",
            fecha_envio: "",
            total: "",
            pagado: [],
            comentario: ""
        });
        
    } catch (error) {
        console.error("❌ Error completo:", error);
        
        // Mostrar mensaje de error más detallado
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
            showNotification(`❌ Error ${error.response.status}: ${error.response.data?.error || error.message}`, 'error');
        } else if (error.request) {
            showNotification('❌ No se pudo conectar al servidor', 'error');
        } else {
            showNotification(`❌ Error: ${error.message}`, 'error');
        }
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
        <div className="form-container">
            {/* Fondo con partículas decorativas */}
            <div className="particles">
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
            </div>

            <div className="form-card">
                {/* Cabecera con icono animado */}
                <div className="form-header">
                    <div className="header-icon">
                        <svg className="animated-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 7L9 18L4 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <h2 className="form-title">Registro de Pedido</h2>
                    <p className="form-subtitle">Completa los detalles del pedido</p>
                </div>

                <form onSubmit={handleSubmit} className="form-body">
                    {/* Barra de progreso */}
                    <div className="progress-bar">
                        <div className="progress-fill" style={{width: '60%'}}></div>
                    </div>

                    {/* Sección: Información del Cliente */}
                    <div className="form-section">
                        <h3 className="section-title">
                            <span className="section-icon">👤</span>
                            Información del Cliente
                        </h3>
                        
                        <div className="input-group">
                            <label className="input-label">
                                Nombre completo
                                <span className="required">*</span>
                            </label>
                            <div className="input-wrapper">
                                <span className="input-icon">👤</span>
                                <input
                                    type="text"
                                    name="nombre"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                    placeholder="Ej: Juan Pérez"
                                    className="form-input"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">
                                Teléfono
                                <span className="required">*</span>
                            </label>
                            <div className="input-wrapper">
                                <span className="input-icon">📱</span>
                                <input
                                    type="tel"
                                    name="telefono"
                                    value={form.telefono}
                                    onChange={handleChange}
                                    maxLength="10"
                                    required
                                    placeholder="10 dígitos"
                                    className="form-input"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Sección: Fechas */}
                    <div className="form-section">
                        <h3 className="section-title">
                            <span className="section-icon">📅</span>
                            Fechas del Pedido
                        </h3>
                        
                        <div className="dates-grid">
                            <div className="input-group">
                                <label className="input-label">Fecha solicitud</label>
                                <div className="input-wrapper">
                                    <span className="input-icon">📆</span>
                                    <input
                                        type="date"
                                        name="fecha_solicitud"
                                        value={form.fecha_solicitud}
                                        onChange={handleChange}
                                        required
                                        className="form-input"
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Fecha envío</label>
                                <div className="input-wrapper">
                                    <span className="input-icon">🚚</span>
                                    <input
                                        type="date"
                                        name="fecha_envio"
                                        value={form.fecha_envio}
                                        onChange={handleChange}
                                        required
                                        className="form-input"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sección: Métodos de Pago */}
                    <div className="form-section">
                        <h3 className="section-title">
                            <span className="section-icon">💳</span>
                            Métodos de Pago
                        </h3>
                        
                        <div className="payment-grid">
                            {["Efectivo", "Transferencia", "Tarjeta", "Depósito"].map((metodo, index) => (
                                <label key={metodo} className={`payment-option ${form.pagado.includes(metodo) ? 'selected' : ''}`}>
                                    <input
                                        type="checkbox"
                                        value={metodo}
                                        checked={form.pagado.includes(metodo)}
                                        onChange={handlePagadoChange}
                                        className="payment-checkbox"
                                    />
                                    <span className="payment-icon">
                                        {index === 0 && '💵'}
                                        {index === 1 && '🏦'}
                                        {index === 2 && '💳'}
                                        {index === 3 && '📦'}
                                    </span>
                                    <span className="payment-label">{metodo}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Sección: Total y Comentario */}
                    <div className="form-section">
                        <div className="total-comment-grid">
                            <div className="input-group">
                                <label className="input-label">
                                    Total ($)
                                    <span className="required">*</span>
                                </label>
                                <div className="input-wrapper">
                                    <span className="input-icon">💰</span>
                                    <input
                                        type="number"
                                        name="total"
                                        value={form.total}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="form-input"
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Comentario</label>
                                <div className="input-wrapper">
                                    <span className="input-icon">📝</span>
                                    <textarea
                                        name="comentario"
                                        value={form.comentario}
                                        onChange={handleChange}
                                        rows="3"
                                        placeholder="Notas adicionales..."
                                        className="form-textarea"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Botón de envío */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`submit-button ${loading ? 'loading' : ''}`}
                    >
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Guardando...
                            </>
                        ) : (
                            <>
                                <span className="button-icon">📦</span>
                                Guardar Pedido
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default PedidoForm;