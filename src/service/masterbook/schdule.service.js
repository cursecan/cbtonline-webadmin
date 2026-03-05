import { api } from "../../lib/api"

export const scheduleService = {
    getList: () => {
        return api.get('/masterbook/schedule/?type=1')
    },
    getCloseList: () => {
        return api.get('/masterbook/schedule/?type=2')
    },
    create: (data) => {
        return api.post('/masterbook/schedule/', data)
    },
    detail: (id) => {
        return api.get(`/masterbook/schedule/${id}/`)
    },
    soal: (id) => {
        return api.get(`/masterbook/schedule/${id}/soal/`)
    },
    close: (id) => {
        return api.post(`/masterbook/schedule/${id}/close/`)
    },
    cancel: (id) => {
        return api.post(`/masterbook/schedule/${id}/cancel/`)
    },
    peserta: (id) => {
        return api.get(`/masterbook/schedule/${id}/peserta/`)
    }
}