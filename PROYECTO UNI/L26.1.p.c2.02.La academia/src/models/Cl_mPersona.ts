export abstract class Cl_mPersona {
    private _nombre: string;
    private _edad: number;
    private _genero: string; // "M" para Masculino, "F" para Femenino

    constructor(nombre: string, edad: number, genero: string) {
        this._nombre = nombre;
        this._edad = edad;
        this._genero = genero.toUpperCase();
    }

    // --- Getters para permitir el acceso a los datos desde otras clases ---
    get nombre(): string {
        return this._nombre;
    }

    get edad(): number {
        return this._edad;
    }

    get genero(): string {
        return this._genero;
    }

    // --- Setters por si necesitas actualizar algún dato ---
    set nombre(n: string) {
        this._nombre = n;
    }

    set edad(e: number) {
        this._edad = e;
    }

    set genero(g: string) {
        this._genero = g.toUpperCase();
    }
}