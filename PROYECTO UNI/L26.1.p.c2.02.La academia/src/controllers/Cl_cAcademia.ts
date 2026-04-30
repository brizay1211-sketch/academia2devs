import { Cl_mAcademia } from "../models/Cl_mAcademia.js";
import { Cl_mInscrito } from "../models/Cl_mInscrito.js";
import { Cl_vAcademia } from "../views/Cl_vAcademia.js";

export class Cl_cAcademia {
    private _modelo: Cl_mAcademia;
    private _vista: Cl_vAcademia;

    constructor(modelo: Cl_mAcademia, vista: Cl_vAcademia) {
        this._modelo = modelo;
        this._vista = vista;
    }
    // Dentro de tu clase Cl_cAcademia
escucharEventos() {
    const btn = document.getElementById("btnAgregar");

    btn?.addEventListener("click", () => {
        // 1. Obtener los elementos del DOM (los inputs del HTML)
        const inNombre = document.getElementById("nombre") as HTMLInputElement;
        const inEdad = document.getElementById("edad") as HTMLInputElement;
        const inSexo = document.getElementById("sexo") as HTMLSelectElement;
        const inTipo = document.getElementById("tipoCurso") as HTMLSelectElement;

        // 2. Crear el nuevo objeto inscrito con los valores capturados
        const nuevoInscrito = new Cl_mInscrito(
            inNombre.value,
            parseInt(inEdad.value),
            inSexo.value,
            parseInt(inTipo.value)
        );

        // 3. Pasarlo al modelo (la clase academia)
        this._modelo.agregarInscrito(nuevoInscrito);

        // 4. Actualizar el reporte en pantalla
        this.reportar();

        // 5. Limpiar los campos para el siguiente registro
        inNombre.value = "";
        inEdad.value = "";
    });
}

    /**
     * Recibe un objeto inscrito y lo envía al modelo para su procesamiento
     */
    procesarInscrito(inscrito: Cl_mInscrito): void {
        this._modelo.agregarInscrito(inscrito);
    }

    /**
     * Solicita los resultados finales al modelo y los envía a la vista para mostrar el reporte
     */
   reportar(): void {
        this._vista.mostrarReporte(
            this._modelo.cantidadInscritos,
            this._modelo.calcularIngresoTotal(),
            this._modelo.calcularPorcentajeMenores(),
            this._modelo.calcularPorcentajePorCurso(1), // Inglés
            this._modelo.calcularPorcentajePorCurso(2), // Computación
            this._modelo.calcularPorcentajePorCurso(3)  // I.A.
        );
    }
}