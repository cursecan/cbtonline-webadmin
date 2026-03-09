import { api } from "../../lib/api"

export const subkelasService = {
    list: () => {
        return api.get('/master/subkelas/')
    },
    create: (payload) => {
        return api.post('/master/subkelas/', payload)
    },
    update: (id, payload) => {
        return api.put(`/mater/subkelas/${id}/`, payload)
    },
    delete: (id) => {
        return api.delete(`/master/subkelas/${id}/`)
    }
}