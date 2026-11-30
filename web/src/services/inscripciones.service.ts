import api from './api.js';

// Solicita las matrículas del usuario autenticado junto con su progreso.
export const getMisInscripciones = () => api.get('/inscripciones').then((r) => r.data);
