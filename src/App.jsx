import './index.css';

import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import HomeScreen from './components/menu/home_screen';
import MenuScreen from './components/menu/menu_screen';

import RidersScreen from './components/riders/riders_screen';

import RacesScreen from './components/races/races_screen';
import RaceScreen from './components/races/race_screen';

import MapScreen from './components/races/map_screen';

import TeamsScreen from './components/teams/teams_screen';
import SponsorsScreen from './components/teams/sponsors_screen';

import TicketsScreen from './components/tickets/tickets_screen';
import OrderScreen from './components/tickets/order_screen';

import AuthProvider from "./auth0_provider";

function Main() {
	return (
		<Routes>
			<Route path="/" element={<HomeScreen />} />
			<Route path="/menu" element={<MenuScreen />} />
			<Route path="/list_riders" element={<RidersScreen />} />

			<Route path={'/list_races'} element={<Outlet />}>
				<Route index element={<RacesScreen />} />
				<Route path={':id'} element={<RaceScreen />} />
			</Route>

	  		<Route path="/races_map" element={<MapScreen />} />
	  		<Route path="/list_teams" element={<TeamsScreen />} />
			<Route path="/show_sponsors/:id" element={<SponsorsScreen />} />

			<Route path="/list_tickets" element={<TicketsScreen />} />
			<Route path="/order_tickets" element={<OrderScreen />} />
    
		</Routes>
	);
}

function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Main />
			</BrowserRouter>
		</AuthProvider>
	);
}

export default App;
