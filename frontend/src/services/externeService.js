import api from './api';
const basePath = '/externes';
export default {
    getAll: async () => (await api.get(basePath)).data,
    getById: async (id) => (await api.get(`${basePath}/${id}`)).data,
    create: async (data) => (await api.post(basePath, data)).data,
    update: async (id, data) => (await api.put(`${basePath}/${id}`, data)).data,
    delete: async (id) => (await api.delete(`${basePath}/${id}`)).data
};
