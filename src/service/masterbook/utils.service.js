import { api } from "../../lib/api";

export const utilService = {
    getTokenKit: () => api.get('/masterbook/imagekit-token/')
}