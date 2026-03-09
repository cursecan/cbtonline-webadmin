import { api } from "../../lib/api"

export const guruService = {
    list: () => {
        return api.get('/user/teacher/')
    },
    create: (payload) => {
        return api.post('/user/teacher/', payload)
    }
}