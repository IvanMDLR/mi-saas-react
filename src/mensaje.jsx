

//compent mensaje perra
// 1. definimos el componente  con una funcion  de javascript
//palabra "props" obejto con datos que le enviamos fuera

function Mensaje(props) {
    //2. logica del componente antes del html
    //preguntamos ¿el rol que me han pasado es props es "usuario?
    // si es si (?) guardamos msg-usuario(Verde)
    // si no (:) guardamos msg-ia (gris)"
    const claseCSS = props.rol === "usuario" ? "msg-usuario" : "msg-ia";
    // hacemos lo mismo con el texto del mensaje en negrita
    const nombreCaja = props.rol === "usuario" ? "USUARIO" : "IA MASTER ";
    
    //ZONA RENDERIZADO (RETURN)
    //Todo lo que vaya dentro del retrun es lo que react pintara en la pantalla(JSX)
    return(
        // importante: en html normal usariamos "class" pero en react es obligatorio 
        //usar "className" para asignar clases CSS 
        //las llaves {claseCSS} le dicen a react "oye perra, que esto no es un texto normal, puta variable de javascript
        <div className={claseCSS}>
            {/*Inyectamos la variable nombreCaja en negrita*/}
            <b>{nombreCaja}</b><br />
            {/*Inyectamos el texto del mensaje que nos han pasado por props*/}
            {props.texto }
            </div>
    
    )
//4. exportamos la pieza
//si no ponemos esta linea, los demas archivos no se puto ven joder, me cago en la puta
}
export default Mensaje;