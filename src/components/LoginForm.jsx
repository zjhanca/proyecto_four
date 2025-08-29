import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {

    // El estado loginData se utiliza para almacenar los datos del formulario (email, password).
    // En este caso, se está utilizando para almacenar los datos del formulario de inicio de sesión.
    //setLoginData es una función que se utiliza para actualizar el estado loginData.
    
    
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });
    // El estado error se utiliza para almacenar mensajes de error que se muestran al usuario.
    // En este caso, se está utilizando para mostrar mensajes de error cuando el usuario no introduce un email o contraseña.
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { id, value } = e.target;
        setLoginData(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validar campos vacíos
        if (!loginData.email || !loginData.password) {
            setError('Por favor, complete todos los campos');
            return;
        }

        // Validar formato de email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) {
            setError('Por favor ingrese un email válido');
            return;
        }

        // Obtener usuarios registrados
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Buscar usuario por email
        const user = users.find(u => 
            u.email === loginData.email && 
            u.password === loginData.password
        );

        if (user) {
            // Guardar sesión (en un caso real usaríamos tokens/JWT)
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Redirigir a welcome
            navigate('/welcome');
        } else {
            alert('Email o contraseña incorrectos');
        }
    };

    return (
        <div className="login-container">
            <h2>Login <img src="https://images.icon-icons.com/2415/PNG/512/mongodb_original_logo_icon_146424.png" alt="" width="80" /></h2>
        
            <form id="loginForm" onSubmit={handleSubmit}>
                
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" required value={loginData.email} onChange={handleChange} autoComplete="" />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" required value={loginData.password} onChange={handleChange} autoComplete="current-password" />
                </div>
                <button type="submit">Iniciar Sesion</button>
                <p>¿No tienes una cuenta? <a href="/register">Registrar</a></p>
            </form>
        </div>   
    );
};

export default LoginForm;