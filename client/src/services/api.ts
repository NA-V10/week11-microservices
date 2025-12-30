import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3005', // Event Bus or individual services
});

export const authService = {
    login: (credentials: any) => axios.post('http://localhost:3001/auth/login', credentials),
    register: (data: any) => axios.post('http://localhost:3001/auth/register', data),
};

export const productService = {
    getProducts: () => axios.get('http://localhost:3002/products'),
    createProduct: (product: any) => axios.post('http://localhost:3002/products', product),
};

export const orderService = {
    placeOrder: (order: any) => axios.post('http://localhost:3003/orders', order),
    getOrders: () => axios.get('http://localhost:3003/orders'),
};

export const notificationService = {
    getNotifications: () => axios.get('http://localhost:3004/notifications'),
};
