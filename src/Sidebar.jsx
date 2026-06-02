//componente sidebar bb

function Sidebar() {
    //no tiene logica completa
    //solo devueve la esctructura visual
    return (
        //recuerda: Convertinos el <aside class="sidebar">
        // del viejo HTML a className.
        <aside className="sidebar">
            <div className="logo-area">
                <h2>IA MAster </h2>
            </div>
            <nav className="menu-lateral">
                <button>+ Nuevo chat</button>
                <div className="historial">
                    <p>Historial reciente...</p>
                    <ul>
                        <li>¿comó hacer dieta?</li>
                        <li>Receta de pizza</li>

                    </ul>

                </div>
                </nav>

                <div className="perfil">
                    <span>Usuario Pro</span>
                </div>
            
        </aside>
    )
}
export default Sidebar;