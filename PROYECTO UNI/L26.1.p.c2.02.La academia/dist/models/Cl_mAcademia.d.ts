import { Cl_mInscrito } from "./Cl_mInscrito.js";
export declare class Cl_mAcademia {
    private _inscritos;
    constructor();
    agregarInscrito(inscrito: Cl_mInscrito): void;
    calcularIngresoTotal(): number;
    calcularPorcentajeMenores(): number;
    get cantidadInscritos(): number;
    calcularPorcentajePorCurso(tipo: number): number;
}
//# sourceMappingURL=Cl_mAcademia.d.ts.map