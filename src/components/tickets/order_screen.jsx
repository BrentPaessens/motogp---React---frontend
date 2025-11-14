import Layout from '../layout_template';

import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

import TicketsService from '../../api/TicketsService';
import CountriesService from '../../api/CountriesService';
import RacesService from '../../api/RacesService';

import OrderForm from './order_form';
import OrderConfirmation from './order_confirmation';

function OrderScreen() {
    const navigate = useNavigate();

    const [countries, setCountries] = useState([]);
    const [races, setRaces] = useState([]);
    const [orderConfirmation, setOrderConfirmation] = useState(null); 


    const getCountries = async () => {
        try {
            const result = await CountriesService.getAll();
            setCountries(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    const getRaces = async () => {
        try {
            const result = await RacesService.getAll();
            setRaces(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    async function handleOrder(order) {
        try{
            const result = await TicketsService.placeOrder(order);
            setOrderConfirmation(result.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getRaces();
    }, []);

    useEffect(() => {
        getCountries();
    }, []);

    return (
        <Layout title="Order Tickets">
            {orderConfirmation ? (
                <OrderConfirmation order={orderConfirmation} onReset={() => setOrderConfirmation(null)} />
            ): (
                <OrderForm countries={countries} races={races} handleOrder={handleOrder} />
            )}
            <p><Link onClick={() => navigate(-1)}>Back</Link></p>
        </Layout>
    );
}

export default OrderScreen;