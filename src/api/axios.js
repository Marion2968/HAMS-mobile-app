import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 5000, // Aborts hanging requests after 5 seconds
    headers: {
        'Content-Type': 'application/json',
    },
});

export default API;