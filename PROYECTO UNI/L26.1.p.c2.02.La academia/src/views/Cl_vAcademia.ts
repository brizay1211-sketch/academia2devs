export class Cl_vAcademia {
    private salida: HTMLElement | null;

    constructor() {
        // Buscamos el div en el index.html
        this.salida = document.getElementById("salidaAcademia");
    }

    /**
     * Recibe todos los cálculos del modelo y los inyecta en el HTML
     */
    mostrarReporte(
        totalInscritos: number, 
        totalIngresos: number, 
        pctMenores: number,
        pctIngles: number,
        pctComputacion: number,
        pctIA: number
    ): void {
        if (this.salida) {
            this.salida.innerHTML = `
                <div class="reporte-seccion">
                    <p><b>--- TOTALES GENERALES ---</b></p>
                    <p>Total de inscritos: ${totalInscritos}</p>
                    <p>Ingresos totales: $${totalIngresos.toFixed(2)}</p>
                </div>
                <hr>
                <div class="reporte-seccion">
                    <p><b>--- ANÁLISIS POR EDAD ---</b></p>
                    <p>Porcentaje de menores de edad: ${pctMenores.toFixed(2)}%</p>
                </div>
                <hr>
                <div class="reporte-seccion">
                    <p><b>--- ANÁLISIS POR CURSOS ---</b></p>
                    <p>Inscritos en Inglés: ${pctIngles.toFixed(2)}%</p>
                    <p>Inscritos en Computación: ${pctComputacion.toFixed(2)}%</p>
                    <p>Inscritos en I.A.: ${pctIA.toFixed(2)}%</p>
                </div>
            `;
        }
    }
}