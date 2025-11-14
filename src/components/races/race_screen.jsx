import Layout from '../layout_template';

import { Link, useNavigate , useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

import RacesService from '../../api/RacesService';
import RaceDetail from './race_detail';

function RaceScreen() {
    const { id } = useParams();
    const [race, setRace] = useState({});
    const navigate = useNavigate();

    const getRace = async (id) => {
        try {
            const result = await RacesService.getById(id);
            setRace(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getRace(id);
    }, [id]);


    return (
        <Layout title={`Race - ${race.name}`}>
            <RaceDetail key={race.id} race={race} />
            <Link onClick={() => navigate(-1)}>Back</Link>
        </Layout>
    );
}

export default RaceScreen;