import { Cl_mAcademia } from "./models/Cl_mAcademia.js";
import { Cl_vAcademia } from "./views/Cl_vAcademia.js";
import { Cl_cAcademia } from "./controllers/Cl_cAcademia.js";
// 1. Inicializamos las piezas del MVC
const modelo = new Cl_mAcademia();
const vista = new Cl_vAcademia();
const controlador = new Cl_cAcademia(modelo, vista);
// 2. ACTIVAMOS EL ESCUCHADOR DE EVENTOS
// Esto es lo que conecta el botón del HTML con la lógica
controlador.escucharEventos();
//# sourceMappingURL=index.js.map