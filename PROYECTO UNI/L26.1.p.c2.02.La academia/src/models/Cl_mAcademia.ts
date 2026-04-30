import { Cl_mInscrito } from "./Cl_mInscrito.js";

export class Cl_mAcademia {
    private _inscritos: Cl_mInscrito[];

    constructor() {
        this._inscritos = [];
    }

    agregarInscrito(inscrito: Cl_mInscrito): void {
        this._inscritos.push(inscrito);
    }

    calcularIngresoTotal(): number {
        let acumulado = 0;
        for (let inscrito of this._inscritos) { // Aproveché de arreglar este for también
            acumulado += inscrito.inversionFinal();
        }
        return acumulado;
    }

    calcularPorcentajeMenores(): number {
        if (this._inscritos.length === 0) return 0;
        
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
    get cantidadInscritos(): number {
        return this._inscritos.length;
    }
    // Método para calcular porcentaje por tipo de curso
    calcularPorcentajePorCurso(tipo: number): number {
        if (this._inscritos.length === 0) return 0;
        let cont = 0;
        for (let inscrito of this._inscritos) {
            if (inscrito.tipoCurso === tipo) cont++;
        }
        return (cont / this._inscritos.length) * 100;
    }
} // <--- ESTA LLAVE CIERRA LA CLASE