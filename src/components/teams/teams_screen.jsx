import Layout from '../layout_template';

import { Link, useNavigate, useParams  } from 'react-router-dom';
import { useEffect, useState } from 'react';

import TeamsList from './teams_list';
import RidersList from '../riders/riders_list';
import TeamsService from '../../api/TeamsService';

function TeamsScreen() {
    const { id } = useParams();
    const [teams, setTeams] = useState([]);
    const [riders, setRiders] = useState([]);
    const navigate = useNavigate();

    const getTeams = async () => {
        try {
            const result = await TeamsService.getAll();
            setTeams(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    const getRiders = async (id) => {
        try {
            const result = await TeamsService.getById(id);
            setRiders(result.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getTeams();
    }, []);

    const handleTeamClick = (teamId) => {
        getRiders(teamId);
    };

    return (
        <Layout title="Teams and Riders">
            <TeamsList teams={teams} onTeamClick={handleTeamClick} />
            {riders.length > 0 &&(
                <div>
                    <RidersList riders={riders}/>
                </div>
            )}
            <Link onClick={() => navigate(-1)}>Back</Link>
        </Layout>
    );
}

export default TeamsScreen;