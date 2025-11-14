import { Link } from 'react-router-dom';

function RaceItem({ race, newMonth }) {

    return (
        <div>
            {newMonth && <h2 style={{ marginTop: '30px'}}>{newMonth}</h2>}
            <span>{race.shortDate}</span>
            <span> </span>
            <Link to={`/list_races/${race.id}`}>
                <span> {race.name} - {race.place} </span>
            </Link>
        </div>
    );
}

function RacesList({ races }) {
    let lastMonth = '';

    return (
        <div>
            {races.map((race) => {
                const raceMonth = new Date(0, race.month - 1)
                .toLocaleString('default', { month: 'long' });
                const capitalizedMonth = raceMonth.charAt(0).toUpperCase() + raceMonth.slice(1);
                const newMonth = capitalizedMonth !== lastMonth ? capitalizedMonth : '';
                lastMonth = capitalizedMonth;
                return <RaceItem key={race.id} race={race} newMonth={newMonth}/>
                })}
        </div>
    );
}

export default RacesList;
