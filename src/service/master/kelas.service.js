import { api } from "../../lib/api"

export const kelasService = {
    getList: () => {
        return api.get('/master/kelas/')
    },
    create: (payload) => {
        return api.post('/master/kelas/', payload)
    },
    detail: (id) => {
        return api.get(`/master/kelas/${id}/`)
    }
}