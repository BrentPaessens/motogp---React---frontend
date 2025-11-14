import styles from './teams_list.module.css';

import { Link } from 'react-router-dom';

function TeamItem({ team, onTeamClick }) {
    return (
        <div className={styles.teamBox} onClick={() => onTeamClick(team.id)}>
            <img
                src={`/assets/teams/${team.logo}`}
                alt={`team.logo`}
                className={styles.teamLogo}
            />
            <div className={styles.info}>
                <div className={styles.teamName}>
                    {team.name}
                    <span> </span>
                    <Link to={`/show_sponsors/${team.id}`} onClick={(e) => e.stopPropagation()} >
                        <i className="bi bi-badge-ad-fill" />
                    </Link>
                </div>
                <div className={styles.riderNames}>
                    {team.riders.map((rider) => (
                        <div key={rider.id}>{rider.firstName} {rider.lastName}</div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function TeamsList({ teams, onTeamClick }) {
    return (
        <div className={styles.teamsContainer}>
            {teams.map((team) => (
                <TeamItem key={team.id} team={team} onTeamClick={onTeamClick} />
            ))}
        </div>
    );
}


export default TeamsList;
