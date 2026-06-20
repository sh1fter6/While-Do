window.addEventListener('load', () => {
    // Usamos un pequeño retraso (setTimeout) para garantizar que el navegador dibuje el diseño antes de lanzar los prompts
    setTimeout(() => {
        let ventas = [
            [],
            []
        ];

        alert("Bienvenido. Ingrese las ventas de 3 días para 2 semanas consecutivas.");

        let i = 0;

        do {
            let j = 0;

            do {
                let inputValido = false;
                let entrada = "";

                do {
                    entrada = prompt(`Ingrese la venta del Día ${j + 1} de la Semana ${i + 1}:`);

                    let valor = parseFloat(entrada);

                    if (isNaN(valor + 1)) {
                        alert("Error: ingrese un número válido");
                    } else {
                        ventas[i][j] = valor;
                        inputValido = true;
                    }
                } while (!inputValido);

                j++;
            } while (j < 3);

            i++;
        } while (i < 2);

        let reporte = "=== REPORTE DE VENTAS ===\n\n";

        let s = 0;

        do {
            let d = 0;
            let totalSemana = 0;

            do {
                totalSemana += ventas[s][d];
                d++;
            } while (d < 3);

            let promedioSemana = totalSemana / 3;

            reporte += `Semana ${s + 1}:
  - Ventas diarias: [${ventas[s].join(", ")}]
  - Total ventas: ${totalSemana}
  - Promedio semanal: ${Math.floor(promedioSemana)}\n\n`;

            s++;
        } while (s < 2);

        alert(reporte);
    }, 100);
});