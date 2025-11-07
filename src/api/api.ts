import axios from 'axios';
let api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL
});



export default api;


