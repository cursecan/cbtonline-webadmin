import { api } from "../../lib/api";

export const soalService = {
    create: (data) => {
        return api.post("/masterbook/soal/", data);
    },
    detail: (id) => {
        return api.get(`/masterbook/soal/${id}/`);
    },
    update: (id, data) => {
        return api.put(`/masterbook/soal/${id}/`, data);
    },
    delete: (id) => {
        return api.post(`/masterbook/soal/${id}/delete/`)
    },
    import: (data) => {
        return api.post('/masterbook/soal-import/', data, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
    },
    submit_import: (data) => {
        return api.post('/masterbook/soal/submit-import/', data)
    }
}