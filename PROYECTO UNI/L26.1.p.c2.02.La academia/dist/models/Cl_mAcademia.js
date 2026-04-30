import { Cl_mInscrito } from "./Cl_mInscrito.js";
export class Cl_mAcademia {
    constructor() {
        this._inscritos = [];
    }
    agregarInscrito(inscrito) {
        this._inscritos.push(inscrito);
    }
    calcularIngresoTotal() {
        let acumulado = 0;
        for (let inscrito of this._inscritos) { // Aproveché de arreglar este for también
            acumulado += inscrito.inversionFinal();
        }
        return acumulado;
    }
    calcularPorcentajeMenores() {
        if (this._inscritos.length === 0)
            return 0;
        let contMenores = 0;
        for (let inscrito of this._inscritos) {
            if (inscrito.edad < 18) {
                contMenores++;
            }
        }
        // Agregamos el return para que devuelva el cálculo
        return (contMenores / this._inscritos.length) * 100;
    } // <--- ESTA LLAVE FALTABA (Cierra el método)
    // Ahora el Getter está en el lugar correcto
    get cantidadInscritos() {
        return this._inscritos.length;
    }
    // Método para calcular porcentaje por tipo de curso
    calcularPorcentajePorCurso(tipo) {
        if (this._inscritos.length === 0)
            return 0;
        let cont = 0;
        for (let inscrito of this._inscritos) {
            if (inscrito.tipoCurso === tipo)
                cont++;
        }
        return (cont / this._inscritos.length) * 100;
    }
} // <--- ESTA LLAVE CIERRA LA CLASE
//# sourceMappingURL=Cl_mAcademia.js.map