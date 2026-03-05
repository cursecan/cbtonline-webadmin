import { api } from "../../lib/api";

export const taskService = {
    getTasks: () => {
        return api.get("/masterbook/task/");
    },
    create: (data) => {
        return api.post("/masterbook/task/", data);
    },
    detail: (id) => {
        return api.get(`/masterbook/task/${id}/`);
    },
    update: (id, data) => {
        return api.put(`/masterbook/task/${id}/`, data);
    },
    soal: (id) => {
        return api.get(`/masterbook/task/${id}/soal/`);
    },
    copy: (id, data) => {
        return api.post(`/masterbook/task/${id}/copy/`, data)
    },
    close: (id) => {
        return api.post(`/masterbook/task/${id}/close_schedule/`)
    },
    delete: (id) => {
        return api.post(`/masterbook/task/${id}/delete/`)
    }
}