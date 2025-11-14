import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Layout from '../layout_template';
import racesImage from '@/assets/races.png';
import ridersImage from '@/assets/riders.png';
import teamsImage from '@/assets/teams.png';
import ticketsImage from '@/assets/tickets.png';

import styles from './menu_screen.module.css';



function MenuScreen() {
    return (
        <Layout>

            <div className={styles.containerCentered}>
                <div className="{styles.cell}">
                    <Link to="/list_races">
                        <img src={racesImage} alt="Races" />
                    </Link>
                </div>
                <div className="{styles.cell}">
                    <Link to="/list_riders">
                        <img src={ridersImage} alt="Riders" />
                    </Link>
                </div>
                <div className="{styles.cell}">
                    <Link to="/list_teams">
                        <img src={teamsImage} alt="Teams" />
                    </Link>
                </div>
                <div className="{styles.cell}">
                    <Link to="/order_tickets">
                        <img src={ticketsImage} alt="Tickets" />
                    </Link>
                </div>
            </div>
        </Layout>
    );
}

export default MenuScreen;