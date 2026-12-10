import axios from 'axios';

export const api = axios.create({
    baseURL: 'https://dummyjson.com/products/category/laptops',
    timeout: 10000, // si tarda más de 10 s, Axios lanza un error
});