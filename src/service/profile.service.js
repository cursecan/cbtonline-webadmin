import { api } from "../lib/api"

export const profileService = {
    getProfile: () => {
        return api.get('/user/profile/')
    }
}