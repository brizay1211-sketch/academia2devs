import { Cl_mAcademia } from "../models/Cl_mAcademia.js";
import { Cl_mInscrito } from "../models/Cl_mInscrito.js";
import { Cl_vAcademia } from "../views/Cl_vAcademia.js";
export declare class Cl_cAcademia {
    private _modelo;
    private _vista;
    constructor(modelo: Cl_mAcademia, vista: Cl_vAcademia);
    escucharEventos(): void;
    /**
     * Recibe un objeto inscrito y lo envía al modelo para su procesamiento
     */
    procesarInscrito(inscrito: Cl_mInscrito): void;
    /**
     * Solicita los resultados finales al modelo y los envía a la vista para mostrar el reporte
     */
    reportar(): void;
}
//# sourceMappingURL=Cl_cAcademia.d.ts.map