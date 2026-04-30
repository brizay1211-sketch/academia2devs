import { Cl_mPersona } from "./Cl_mPersona.js";

export class Cl_mInscrito extends Cl_mPersona {
    private _tipoCurso: number; // 1: Inglés, 2: Computación, 3: I.A.

    constructor(nombre: string, edad: number, genero: string, tipoCurso: number) {
        // Llamamos al constructor del padre (Cl_mPersona)
        super(nombre, edad, genero);
        this._tipoCurso = tipoCurso;
    }

    // --- Getters y Setters ---
    get tipoCurso(): number {
        return this._tipoCurso;
    }

    set tipoCurso(tc: number) {
        this._tipoCurso = tc;
    }

    /**
     * Retorna el costo base según el tipo de curso
     */
    inversionBase(): number {
        switch (this._tipoCurso) {
            case 1: return 20; // Inglés
            case 2: return 25; // Computación
            case 3: return 30; // I.A.
            default: return 0;
        }
    }

    /**
     * Calcula el monto del descuento según las reglas del enunciado
     */
    montoDescuento(): number {
        const base = this.inversionBase();

        // Regla 1: 40% para 3ra edad (>50 mujeres / >60 hombres)
        if ((this.genero === "F" && this.edad > 50) || 
            (this.genero === "M" && this.edad > 60)) {
            return base * 0.40;
        }

        // Regla 2: 20% para menores de edad (< 18)
        if (this.edad < 18) {
            return base * 0.20;
        }

        return 0;
    }

    /**
     * Retorna la inversión final (Base - Descuento)
     */
    inversionFinal(): number {
        return this.inversionBase() - this.montoDescuento();
    }
}