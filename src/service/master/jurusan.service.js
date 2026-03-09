import { api } from "../../lib/api"

export const jurusanService = {
    list: () => {
        return api.get('/master/jurusan')
    },
    create: (payload) => {
        return api.post('/master/jurusan/', payload)
    },
    detail: (id) => {
        return api.get(`/master/jurusan/${id}/`)
    },
    update: (id, payload) => {
        return api.put(`/master/jurusan/${id}/`, payload)
    }
}