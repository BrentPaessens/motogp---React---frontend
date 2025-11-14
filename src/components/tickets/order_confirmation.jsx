function OrderConfirmation({ order, onReset}) {
    return (
        <div className="alert alert-success">
            <h4>Order Confirmed!</h4>
            <ul className="mt-4">
                <li>Thank you <strong>{order.name}</strong> for ordering tickets for the race 
                in <strong>{order.raceName}</strong> on <strong>{order.shortRaceDate}</strong>.</li>
                <li>Your booking is registered on <strong>{order.shortOrderDate}</strong>. We will send 
                the <strong>{order.number}</strong> tickets as soon as possible.</li>
            </ul>
            <p>Your order has been placed successfully!</p>
            <button className="btn btn-success mt-3" onClick={onReset} >Place Another Order</button>
        </div>
    );
}

export default OrderConfirmation;
