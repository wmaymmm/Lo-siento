body, html {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: 'Georgia', serif; /* Una fuente con serifa da un toque más serio y emocional */
    background: #1a1a2e; /* Azul muy oscuro */
    color: #d1d1d1;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
}

.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, transparent 20%, rgba(0,0,0,0.8) 100%);
    pointer-events: none;
}

.container {
    text-align: center;
    z-index: 1;
    max-width: 600px;
    padding: 20px;
}

h1 {
    font-weight: 300;
    letter-spacing: 4px;
    margin-bottom: 30px;
    color: #a2a2bc;
}

.message {
    line-height: 1.8;
    font-style: italic;
    margin-bottom: 20px;
}

.extra-text {
    display: none; /* Se mostrará con JS */
    margin-top: 20px;
    color: #8e8e9e;
    font-size: 0.9em;
}

button {
    background: transparent;
    border: 1px solid #4f4f5e;
    color: #a2a2bc;
    padding: 10px 25px;
    cursor: pointer;
    transition: all 0.5s ease;
    margin-top: 30px;
}

button:hover {
    background: #4f4f5e;
    color: white;
}

/* Animación de aparición */
.fade-in {
    animation: fadeIn ease 3s;
}

@keyframes fadeIn {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
}
