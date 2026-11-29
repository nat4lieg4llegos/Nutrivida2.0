import axios from 'axios';

// Endpoints de autenticación del backend (entregan el token JWT con el rol)
const BASE_URL = 'http://localhost:8080/api/v1/auth';

class AuthService {
    login(usuario, password) {
        return axios.post(`${BASE_URL}/login`, { usuario, password });
    }

    registro(usuario, password) {
        return axios.post(`${BASE_URL}/registro`, { usuario, password });
    }
}

export default new AuthService();
