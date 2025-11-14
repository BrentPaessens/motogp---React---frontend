import Layout from '../layout_template';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import TeamsService from '../../api/TeamsService';
import SponsorsList from './sponsors_list';

function SponsorsScreen() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [sponsors, setSponsors] = useState([]);
    const [teamName, setName] = useState('');
    

    const getSponsors = async (id) => {
        try {
            const result = await TeamsService.getByIdSponsors(id);
            setName(result.data.name);
            setSponsors(result.data.sponsor);  
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(()=> {
        if(id) {
            getSponsors(id);
        }
    }, []);

    return (
        <Layout title={`Sponsors for Team ${teamName}`}>
            <SponsorsList key={sponsors.id} sponsors={sponsors} />
            <Link onClick={() => navigate(-1)}>Back</Link>
        </Layout>
    );
}

export default SponsorsScreen;