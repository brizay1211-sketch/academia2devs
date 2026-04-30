# Estudio UML - La Academia

## Análisis de Herencia y Relaciones

El proyecto "La Academia" establece su lógica sobre un diseño Orientado a Objetos bien estructurado mediante TypeScript:

### 1. Sistema de Herencia
La herencia es el mecanismo principal utilizado para evitar la repetición de código y manejar correctamente a los miembros de la academia.
*   **Clase Base (`Cl_mPersona`)**: Esta es una clase *abstracta* que define las propiedades esenciales de cualquier humano dentro del dominio: `_nombre`, `_edad`, y `_genero`. Como es abstracta, nunca se instancia directamente, sino que sirve de "molde".
*   **Clase Derivada (`Cl_mInscrito`)**: Extiende (`<|--`) a `Cl_mPersona`. Al hacer esto, hereda automáticamente el nombre, edad y género, sin necesidad de reprogramarlos. Se le suma su propia característica única que es el `_tipoCurso` (Inglés, Computación o I.A.). En esta clase ocurre la lógica principal de negocio (cálculo de la inversión según edad y género).

### 2. Interfaces
Se utilizan interfaces para garantizar la forma de los datos crudos antes de que sean objetos:
*   `IDataPersona` exige el nombre, edad y género.
*   `IDataInscrito` **extiende** a `IDataPersona` para exigir además el tipoCurso.

### 3. Agregación (Contenedor)
*   **Clase Gestora (`Cl_mAcademia`)**: Se relaciona con la clase `Cl_mInscrito` a través de una asociación de *agregación* (`o--`). Esto significa que la academia "tiene" o "colecciona" un arreglo de múltiples inscritos (`_inscritos`). Desde aquí se realizan las operaciones masivas o estadísticas (Porcentajes y recuento de ingresos totales).

---

## Código UML (Implementado en Mermaid)

```mermaid
classDiagram
    %% DEFINICIÓN DE INTERFACES %%
    class IDataPersona {
        <<interface>>
        +nombre: string
        +edad: number
        +genero: string
    }

    class IDataInscrito {
        <<interface>>
        +tipoCurso: number
    }

    IDataPersona <|-- IDataInscrito : Extiende

    %% DEFINICIÓN DE CLASES %%
    class Cl_mPersona {
        <<abstract>>
        -_nombre: string
        -_edad: number
        -_genero: string
        +get nombre() string
        +set nombre(n: string)
        +get edad() number
        +set edad(e: number)
        +get genero() string
        +set genero(g: string)
    }

    class Cl_mInscrito {
        -_tipoCurso: number
        +get tipoCurso() number
        +set tipoCurso(tc: number)
        +inversionBase() number
        +montoDescuento() number
        +inversionFinal() number
    }

    Cl_mPersona <|-- Cl_mInscrito : Hereda

    class Cl_mAcademia {
        -_inscritos: Cl_mInscrito[]
        +agregarInscrito(inscrito: Cl_mInscrito) void
        +calcularIngresoTotal() number
        +calcularPorcentajeMenores() number
        +get cantidadInscritos() number
        +calcularPorcentajePorCurso(tipo: number) number
    }

    %% RELACIONES ENTRE CLASES %%
    Cl_mAcademia "1" o-- "0..*" Cl_mInscrito : Contiene / Agrega
```
