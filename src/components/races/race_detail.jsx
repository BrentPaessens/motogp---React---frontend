function RaceDetail({ race }) {
    
    return (
        <div>
            <h2>{race.shortDate} - {race.place}</h2>
            <p><img 
                src={`/assets/races/${race.id}.jpg`}
                alt={`${race.name}`} /></p>
            <p>{race.description}</p>
            <p>
                <strong>
                    Estimated Total Race Duration: {String(race.duration).split('.')[0]}
                </strong>
            </p>
        </div>
    );
}

export default RaceDetail;