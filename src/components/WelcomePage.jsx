import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Verificar si hay usuario logueado
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) {
            navigate('/login');
        } else {
            setUser(currentUser);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        navigate('/login');
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="login-container">
            <h2>Welcome, {user.username}!</h2>
            <br />
            <p>Email: {user.email}</p>
            <p>Teléfono: {user.telefono}</p>
            <p>Fecha de nacimiento: {new Date(user.fechaNacimiento).toLocaleDateString()}</p>
            <br />
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Welcome;
