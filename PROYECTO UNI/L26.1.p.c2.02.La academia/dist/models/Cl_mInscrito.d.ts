import { Cl_mPersona } from "./Cl_mPersona.js";
export declare class Cl_mInscrito extends Cl_mPersona {
    private _tipoCurso;
    constructor(nombre: string, edad: number, genero: string, tipoCurso: number);
    get tipoCurso(): number;
    set tipoCurso(tc: number);
    /**
     * Retorna el costo base según el tipo de curso
     */
    inversionBase(): number;
    /**
     * Calcula el monto del descuento según las reglas del enunciado
     */
    montoDescuento(): number;
    /**
     * Retorna la inversión final (Base - Descuento)
     */
    inversionFinal(): number;
}
//# sourceMappingURL=Cl_mInscrito.d.ts.map