import { api } from "../../lib/api";

export const optionService = {
    create: (data) => {
        return api.post("/masterbook/option/", data);
    },
    detail: (id) => {
        return api.get(`/masterbook/option/${id}/`);
    },
    update: (id, data) => {
        return api.put(`/masterbook/option/${id}/`, data);
    },
}