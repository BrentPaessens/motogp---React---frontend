import apiClient from "./api_client";


const TeamsService = {

    getAll() {
        return apiClient.get('/teams');
    },

    getById(id) {
        return apiClient.get(`/teams/${id}/riders`);
    },

    getByIdSponsors(id) {
        return apiClient.get(`/teams/${id}/sponors`);
    }

};

export default TeamsService;