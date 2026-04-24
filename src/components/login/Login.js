import React, { useState } from 'react';
import fondo from '../imagenes/fondo.jpg';

function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const envioFormulario = (event) => {
        event.preventDefault();
        props.inicioSesion(email, password);
    }

    return (
        <div style={{ backgroundImage: `url(${fondo})`, backgroundSize: 'cover', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <form onSubmit={envioFormulario} style={{ background: 'white', padding: '20px', borderRadius: '10px' }}>
                <h2 style={{ textAlign: 'center', color: 'black' }}>INICIO SESIÓN</h2>
                
                <label style={{ color: 'black', display: 'block' }}>Email</label>
                <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />

                <label style={{ color: 'black', display: 'block', marginTop: '10px' }}>Contraseña</label>
                <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                />

                <button type="submit" style={{ marginTop: '20px', width: '100%' }}>Entrar</button>
            </form>
        </div>
    );
}
export default Login;