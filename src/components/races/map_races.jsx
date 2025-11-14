import { useNavigate } from 'react-router-dom';
import worldImage from '@/assets/map.png';

function MapRaces({ races }) {
    const navigate = useNavigate()

    function gotoDetails(id) {
        navigate("/list_races/" + id);
    }

    return (
        <div>
            <map id="mymap" name="mymap">
                {races.map((race) => {
                    return(
                        <area key={race.id}
                            onClick={() => gotoDetails(race.id)}
                            alt={`Race ${race.id}`}
                            shape="circle"
                            coords={`${race.x}, ${race.y},10`}
                            style={{ cursor: 'pointer' }} 
                        />
                    );
                })}
            </map>
            <img src={worldImage} alt="World" useMap="#mymap" />
        </div>
    );
}

export default MapRaces;
