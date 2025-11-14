import apiClient from "./api_client";


const RacesService = {

    getAll() {
        return apiClient.get('/races');
    },

    getById(id) {
        return apiClient.get(`/races/${id}`);
    },
};

export default RacesService;