/**
 * SUSTENTACIÓN ACADÉMICA: CAPA DE SERVICIOS (API CLIENT)
 * Este módulo gestiona las peticiones HTTP relacionadas con el catálogo de servicios.
 * - Centralización: Se define la URL base en un solo lugar para facilitar cambios de entorno.
 * - Asincronía: Utiliza async/await para manejar la comunicación con el backend de Node.js.
 */
import axios from 'axios';

// URL que conecta con tu controlador de servicios en el backend
const API_URL = 'http://localhost:3000/api/servicios';

const serviciosService = {
    /**
     * Obtiene la lista completa de servicios (Spa, Minibar, etc.) 
     * para alimentar los desplegables en ReservaServicios.js.
     */
    obtenerServicios: async () => {
        try {
            const response = await axios.get(API_URL);
            return response.data;
        } catch (error) {
            console.error("Error al obtener el catálogo de servicios:", error);
            throw error;
        }
    },

    /**
     * Permite obtener un servicio específico por su ID.
     */
    obtenerServicioPorId: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Error al obtener el servicio ${id}:`, error);
            throw error;
        }
    }
};

/**
 * IMPORTANTE PARA LA SUSTENTACIÓN:
 * El 'export default' es lo que permite que otros componentes como ReservaServicios.js 
 * puedan importar este objeto sin que la terminal arroje errores de exportación.
 */
export default serviciosService;