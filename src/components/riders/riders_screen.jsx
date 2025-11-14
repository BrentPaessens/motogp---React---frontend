import Layout from '../layout_template';

import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


import RidersList from './riders_list';

import RidersService from '../../api/RidersService';
import { useEffect, useState } from 'react';

function RidersScreen() {
    const [riders, setRiders] = useState([]);
    const navigate = useNavigate();

    const getRiders = async () => {
        try {
            const result = await RidersService.getAll();
            setRiders(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getRiders();
    }, []);


    return (
        <Layout title="Riders">
            <RidersList riders={riders}/>
            <Link onClick={() => navigate(-1)}>Back</Link>
        </Layout>
    );
}

export default RidersScreen;