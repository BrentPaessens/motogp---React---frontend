import Layout from '../layout_template';

import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import RacesList from './races_list';
import RacesService from '../../api/RacesService';

function RacesScreen() {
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
        <Layout title="Races">
            <RacesList races={races}/>
            <p> </p>
            <p>
                <Link onClick={() => navigate(-1)}>Back</Link> |
                <span> </span>
                <Link to="/races_map">Races on Map</Link>
            </p>
        </Layout>
    );
}

export default RacesScreen;