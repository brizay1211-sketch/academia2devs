// Interfaz base con los datos mínimos de cualquier persona
export interface IDataPersona {
    nombre: string;
    edad: number;
    genero: string; // "M" o "F"
}

// Interfaz específica para el Inscrito (incluye lo de persona + el curso)
export interface IDataInscrito extends IDataPersona {
    tipoCurso: number; // 1: Inglés, 2: Computación, 3: I.A.
}