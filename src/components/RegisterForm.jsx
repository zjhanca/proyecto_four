import React, { useState } from 'react';

const RegisterForm = () => {

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        email: '',
        telefono: '',
        fechaNacimiento: ''
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validar que todos los campos estén completos
        if (!formData.username || !formData.password || !formData.email || 
            !formData.telefono || !formData.fechaNacimiento) {
            alert('Por favor, complete todos los campos');
            return;
        }

        // Obtener usuarios existentes del localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Verificar si el usuario ya existe
        const userExists = users.some(user => user.email === formData.email);
        if (userExists) {
            alert('El email ya está registrado');
            return;
        }

        // Agregar nuevo usuario
        const newUser = {
            id: Date.now(), // ID único basado en timestamp
            ...formData,
            fechaRegistro: new Date().toISOString()
        };

        users.push(newUser);
        
        // Guardar en localStorage (simulando un archivo JSON)
        localStorage.setItem('users', JSON.stringify(users));
        
        alert('Registro exitoso!');
        
        // Limpiar el formulario
        setFormData({
            username: '',
            password: '',
            email: '',
            telefono: '',
            fechaNacimiento: ''
        });
    };

        return (
        <div className="login-container">
            <form id="registerForm" autoComplete="off" onSubmit={handleSubmit}>
                <h2>Registro <img src="https://images.icon-icons.com/2415/PNG/512/mongodb_original_logo_icon_146424.png" alt="" width="80" /></h2>
                <div>
                    <label htmlFor="username">Nombre:</label>
                    <input type="text" id="username" required autoComplete="off" value={formData.username} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" required autoComplete="off" value={formData.password} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" required autoComplete="off" value={formData.email} onChange={handleChange}/>
                </div>
                <div>
                    <label htmlFor="telefono">Teléfono:</label>
                    <input type="tel" id="telefono" required autoComplete="off" value={formData.telefono} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="fecha-nacimiento">Fecha Nacimiento:</label>
                    <input type="date" id="fechaNacimiento" required autoComplete="off" value={formData.fechaNacimiento} onChange={handleChange} />
                </div>
                <button type="submit">Registrar</button>
            </form>
            <p>¿Ya tienes una cuenta? <a href="login/">Iniciar sesión</a></p>
        </div>
    );
};

export default RegisterForm;