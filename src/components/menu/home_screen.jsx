import { Link } from "react-router-dom";
import Layout from '../layout_template';

import logoImage from '@/assets/logo.png';

import styles from './home_screen.module.css';

function HomeScreen() {
    return (
        <Layout>
            <Link to="/menu">
                <img src={logoImage} className={styles.logoMotogp} alt="MotoGP logo" />
            </Link>
            
            
        </Layout>
    );
}

export default HomeScreen;