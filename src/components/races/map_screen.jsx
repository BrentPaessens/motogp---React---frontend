import Layout from '../layout_template';

import { Link, useNavigate, useParams  } from 'react-router-dom';
import { useEffect, useState } from 'react';

import RacesService from '../../api/RacesService';
import MapRaces from './map_races';

function MapScreen() {
    const [races, setRaces] = useState([]);
    const navigate = useNavigate();

    const getRaces = async () => {
        try {
            const result = await RacesService.getAll();
            setRaces(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getRaces();
    }, []);


    return (
        <Layout title="Races on Map">
            <MapRaces  races={races}/>
            <Link onClick={() => navigate(-1)}>Back</Link>
        </Layout>
    );
}

export default MapScreen;