import apiClient from "./api_client";


const TicketsService = {
    getAll(params) {
        return apiClient.get('/tickets', { 
            params,
        });
    },


    getById(id) {
        return apiClient.get(`/tickets/${id}`);
    },

    placeOrder(orderData) {
        return apiClient.post('/tickets', orderData);
    },
    
    registerPayment(ticketId) {
        const patchDocument = [
            {
                op: "replace",
                path: "/paid",
                value: true
            }
        ];
    
        return apiClient.patch(`/tickets/${ticketId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json'
            }
        });
    }
};

export default TicketsService;