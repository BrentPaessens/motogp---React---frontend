function TicketItem({ ticket, handlePay }) {
    return (
        <tr>
            <td>{ticket.shortOrderDate}</td>
            <td>{ticket.name}</td>
            <td>{ticket.email}</td>
            <td>{ticket.address}</td>
            <td>{ticket.countryAddress}</td>
            <td>{ticket.raceName}</td>
            <td>{ticket.number}</td>
            <td> 
                {ticket.paid ? "Paid" : ""}
                    {!ticket.paid &&(
                        <button className="btn btn-success" onClick={() => handlePay(ticket.id)}>
                            Pay
                        </button>
                    )}
            </td>
        </tr>
    );
}



function TicketsList({ tickets, handlePay }) {
    return (
        <table className="table table-striped">
            <thead>
                <tr>
                    <th scope="col">Order Date</th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Address</th>
                    <th scope="col">Country</th>
                    <th scope="col">Race</th>
                    <th scope="col">#Tickets</th>
                    <th scope="col">Paid</th>
                </tr>
            </thead>
            <tbody>
            {tickets.map((ticket) => {
                return <TicketItem key={ticket.id} ticket={ticket} handlePay={handlePay} />
            })}
            </tbody>
        </table>
    );
}

export default TicketsList;