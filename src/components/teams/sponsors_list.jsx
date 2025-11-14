import styles from './sponsors_list.module.css';

function SponsorItem({ sponsor }) {
    return (
        <div className={styles.sponorsBox}>
            <h2 className={styles.sponsorName}>{sponsor.name}</h2>
                <img
                    src={`/assets/sponsors/${sponsor.logo}`}
                    alt={`${sponsor.name} logo`}
                    onClick={() => window.open(sponsor.officialWebsite)}
                    style={{ cursor: 'pointer' }}
                />
        </div>
    );
}

function SponsorsList({ sponsors }) {
        // Ensure sponsors is always an array
    if (!Array.isArray(sponsors)) {
        return <div>No sponsors available.</div>;
    }


    return (
        <div className={styles.sponsorsContainer}>
            {sponsors.map((sponsor) => (
                <SponsorItem key={sponsor.id} sponsor={sponsor}/>
            ))}
        </div>
    );
}

export default SponsorsList;
