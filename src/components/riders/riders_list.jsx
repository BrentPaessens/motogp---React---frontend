import styles from './riders_list.module.css';

function RiderItem({ rider }) {
    return (
        <div className={styles.riderBox}>
            <img
                src={`/assets/riders/${rider.riderNumber}.jpg`}
                alt={` Rider`}
                className={styles.riderPhoto}
            />
            <div className={styles.info}>
                <div className={styles.flagNumber}>
                    <img
                        src={`/assets/flags/${rider.flagNumber}.png`}
                        alt={` flag`}
                        className={styles.countryFlag}
                    />
                    <span className={styles.number}>{rider.riderNumber}</span>
                </div>
                <div className={styles.riderName}>
                    {rider.firstName} {rider.lastName}
                </div>
                <div className={styles.teamName}>
                    {rider.teamName}
                </div>
            </div>
        </div>
    );
}

function RidersList({ riders }) {
    return (
        <div className={styles.ridersContainer}>
            {riders.map((rider) => {
                return <RiderItem key={rider.id} rider={rider} />
                })}
        </div>
    );
}

export default RidersList;