export class Cl_mPersona {
    constructor(nombre, edad, genero) {
        this._nombre = nombre;
        this._edad = edad;
        this._genero = genero.toUpperCase();
    }
    // --- Getters para permitir el acceso a los datos desde otras clases ---
    get nombre() {
        return this._nombre;
    }
    get edad() {
        return this._edad;
    }
    get genero() {
        return this._genero;
    }
    // --- Setters por si necesitas actualizar algún dato ---
    set nombre(n) {
        this._nombre = n;
    }
    set edad(e) {
        this._edad = e;
    }
    set genero(g) {
        this._genero = g.toUpperCase();
    }
}
//# sourceMappingURL=Cl_mPersona.js.map