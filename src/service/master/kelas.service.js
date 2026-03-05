import { api } from "../../lib/api"

export const kelasService = {
    getList: () => {
        return api.get('/master/kelas/')
    }
}