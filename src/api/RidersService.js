import apiClient from "./api_client";

const RidersService = {

    getAll() {
        return apiClient.get('/riders');
    },
};

export default RidersService;