var numeroEntrada = 0, factorial = 1, opcion;

do {
    opcion = parseInt(prompt("Elija una opcion del menú: \n1. Calcular factorial. \n2. Determinar si es par o impar. \n3. Terminar."));

    switch (opcion) {
        case 1:
            numeroEntrada = parseInt(prompt("Ingrese un número:"));
            for (let i = 1; i <= numeroEntrada; i++) {
                factorial = factorial * i;
            }
            alert("El factorial de " +numeroEntrada+ " es: " +factorial);
            break;
        case 2:
            numeroEntrada = parseInt(prompt("Ingrese un número: "));
            if (numeroEntrada % 2 == 0) {
                alert(numeroEntrada+ " es par.");
            } else {
                alert(numeroEntrada+ " es impar.");
            }
            break;
        case 3:
            alert("Gracias por usar el programa.");
            break;
        }
} while (opcion != 3);