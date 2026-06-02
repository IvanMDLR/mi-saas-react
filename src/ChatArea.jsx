//Component: chatarea (zona derecha de la pantalla
//importae a ,ls hijos

import Mensaje from"./Mensaje";

function chatArea() {
    return (
        //la etiqueta <main> envuelve toda la parte derecha de la pantalla
        <main className="chat-area">
        {/* Zona 1: Historial de mensajes */}
        <section className="mensajes-container" id="caja de mensajes">
            {/* Aquí se mostrarán los mensajes del chat */}
            <Mensaje rol="ia" texto="gorda o barata?    "/>
            <Mensaje rol="usuario" texto="¡Eres un maldito imbécil! ¿Por qué me hablas así?"/>
            <Mensaje rol="ia" texto="¡Porque te lo mereces! ¡Eres un inútil!"/>
        </section>
        {/* Zona 2: caja para escribir el input */}
        <footer className="input-area">
            <form className="chat-form">
                <input
                    type="text"
                    id="input-mensaje"
                    placeholder="Escribe tu mensaje aquí..."
                    autoComplete="off"
                />
                <button type="submit">Enviar</button>
            </form>
        </footer>
    </main>
    )
}
export default chatArea;


