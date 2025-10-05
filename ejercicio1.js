
const boton = document.getElementById('iniciarPrograma');

boton.addEventListener('click', saludarUsuario);

function saludarUsuario() {
  
    let nombre = prompt("Por favor, introduce tu nombre:");

    
    if (nombre === null || nombre.trim() === "") {
        alert("¡Operación cancelada o nombre no proporcionado!");
        return; 
    }

   
    let edad = prompt("Ahora, introduce tu edad:");
    if (edad === null || edad.trim() === "") {
        alert("¡Operación cancelada o edad no proporcionada!");
        return;
    }
    
    let edadNumerica = Math.floor(Number(edad));

   
    let mensaje = `Hola ${nombre}, usted tiene ${edadNumerica} años.`;
    alert(mensaje);
}