

function calcularRaices() {
   
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);

    const resultadoDiv = document.getElementById('resultado');
    let mensaje = '';

    if (a === 0) {
        if (b !== 0) {
            // Caso Lineal (bx + c = 0)
            const x = (-c / b).toFixed(2);
            mensaje = `No es cuadrática . ${x}`;
        } else if (c !== 0) {
            // Caso Sin Solución (0 = c)
            mensaje = 'la ecuación no tiene solución'
        } else {
            // Caso Infinitas Soluciones (0 = 0)
            mensaje = 'La ecuación tiene infinitas soluciones (0 = 0).';
        }
        resultadoDiv.innerHTML = mensaje;
        return;
    }

    // 3. Calcular el Discriminante: Δ = b² - 4ac
    const discriminante = b * b - 4 * a * c;

    // 4. Determinar el tipo de solución
    if (discriminante > 0) {
        // Dos raíces reales y distintas
        const sqrtD = Math.sqrt(discriminante);
        const x1 = (-b + sqrtD) / (2 * a);
        const x2 = (-b - sqrtD) / (2 * a);
        
        mensaje = `Las raíces son reales y distintas: $x_1 = ${x1.toFixed(2)}$, $x_2 = ${x2.toFixed(2)}`;

    } else if (discriminante === 0) {
        // Una raíz real (doble)
        const x = -b / (2 * a);
        
        mensaje = `La raíz es real y doble: $x_1 = x_2 = ${x.toFixed(2)}`;

    } else { 
        // Raíces complejas conjugadas (discriminante < 0)
        const parteReal = (-b / (2 * a)).toFixed(2);
        const parteImaginaria = (Math.sqrt(Math.abs(discriminante)) / (2 * a)).toFixed(2);
        
        mensaje = `Las raíces son complejas conjugadas: $x_1 = ${parteReal} + ${parteImaginaria}i$, $x_2 = ${parteReal} - ${parteImaginaria}i$`;
    }

    // 5. Mostrar el resultado
    resultadoDiv.innerHTML = mensaje;
}

// Mensaje de inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('resultado').innerHTML = 'Ingresa los valores y haz clic en el botón.';
});