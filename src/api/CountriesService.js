import apiClient from "./api_client";


const CountriesService = {

    getAll() {
        return apiClient.get('/countries');
    },

    getAllWithTickets() {
        return apiClient.get('/countries?withTickets=true');
    },
};

export default CountriesService;