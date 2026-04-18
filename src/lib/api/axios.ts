import axios from "axios";

// Configuramos la URL base de la API Lo sacamos en variable de entorno
const api = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});
export default api;

// Agregamos un interceptor para incluir el token de autenticación en cada solicitud
api.interceptors.request.use((config) => {
	const token = localStorage.getItem("authToken"); // Aun no se ha implementado auth, pero esto es lo que se haría para incluir el token en cada solicitud
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});
