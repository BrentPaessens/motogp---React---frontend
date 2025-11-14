import Layout from '../layout_template';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

import TicketsService from '../../api/TicketsService';
import TicketsList from './tickets_list';
import TicketsFilter from './tickets_filter';
import CountriesService from '../../api/CountriesService';
import RacesService from '../../api/RacesService';
import Pagination from '../ui/pagination';

import { useAuth0 } from "@auth0/auth0-react";

function TicketsScreen() {
    const [tickets, setTickets] = useState([]);
    const [countries, setCountries] = useState([]); 
    const [races, setRaces] = useState([]);
    const [pageCount, setPageCount] = useState([]);
    const navigate = useNavigate();
    const [filters, setFilters] = useState({ searchQuery: "", countryId: 0, raceId: 0, open: false, pageNumber: 1, pageSize: 10 });
    const {getAccessTokenSilently} = useAuth0();



    const getTickets = async (filters) => {
        try {
            // const token = await getAccessTokenSilently();
            const result = await TicketsService.getAll(filters);
            console.log(result.data);
            setTickets(result.data);
            // const paginationHeader = result.headers["x-pagination"];
            // if (paginationHeader) {
            //     const pagination = JSON.parse(paginationHeader);
            //     setPageCount(pagination.TotalPageCount); // Extract total pages
            // }
        } catch (error) {
            console.error(error);
        }
    };

    const getCountries = async () => {
        try {
            const result = await CountriesService.getAll();
            setCountries(result.data); // Assuming result.data contains an array of countries
        } catch (error) {
            console.error(error);
        }
    };

    const getRaces = async () => {
        try {
            const result = await RacesService.getAll();
            setRaces(result.data); // Assuming result.data contains an array of countries
        } catch (error) {
            console.error(error);
        }
    };

    const handlePay = (ticketId) => {
        setTickets(tickets.map(ticket => 
            ticket.id === ticketId ? { ...ticket, paid: true } : ticket
        ));
    };
    
    const handlePageChange = (newPage) => {
        setFilters({ ...filters, pageNumber: newPage }); // Update the pageNumber in filters
    };

    useEffect(() => {
        getTickets(filters);
    }, [filters]);

    useEffect(() => {
        getCountries(); // Fetch countries when the component mounts
    }, []);

    useEffect(() => {
        getRaces(); // Fetch countries when the component mounts
    }, []);

    return (
        <Layout title="Tickets">
            <TicketsFilter
                filters={filters}
                onFilterChange={setFilters}
                countries={countries}
                races={races}
            />

            <Pagination 
                currentPage={filters.pageNumber} 
                totalPages={pageCount} 
                onPageChange={handlePageChange} 
            />

            <TicketsList tickets={tickets} handlePay={handlePay} />
            <p><Link onClick={() => navigate(-1)}>Back</Link></p>
        </Layout>
    );
}

export default TicketsScreen;