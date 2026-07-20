import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer 494b876e-be23-4e7b-a20c-7647e7f988cd',
  },
});