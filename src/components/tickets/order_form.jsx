import { useState } from 'react';

function OrderForm({ countries, races, handleOrder }) {
    const [order, setOrder] = useState({
        name: '',
        email: '',
        address: '',
        countryId: '',
        raceId: '',
        number: 1
    });

    function handleChange (event) {
        const { name, value } = event.target;
        setOrder({
            ...order,
            [name]: value
        });
    };

    function handleNumberChange (event) {
        setOrder({
            ...order,
            number: Number(event.target.value)
        });
    };

    function handleSubmit (event) {
        event.preventDefault();
        handleOrder(order);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={order.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                    type="text"
                    className="form-control"
                    name="email"
                    value={order.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Address</label>
                <input
                    type="text"
                    className="form-control"
                    name="Address"
                    value={order.Address}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Country</label>
                <select
                    className="form-select"
                    name="countryId"
                    value={order.countryId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Country</option>
                        {countries.map((country) => (
                            <option key={country.id} value={country.id}>
                            {country.name}
                            </option>
                        ))}
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label">Race</label>
                <div className="row">
                    {races.map((race) => (
                        <div className="col-md-4 col-sm-6 col-12" key={race.id}>
                            <div className="form-check">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="raceId"
                                    value={race.id}
                                    checked={String(order.raceId) === String(race.id)}
                                    onChange={handleChange}
                                    required
                                />
                                <label className="form-check-label">{race.name}</label>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label"># Tickets</label>
                <input
                    type="number"
                    className="form-control"
                    name="number"
                    min="1"
                    max="10"
                    value={order.number}
                    onChange={handleNumberChange}
                    required
                />
            </div>

            <button type="submit" className="btn btn-primary mb-4">
                Place Order
            </button>
        </form>
    );
}

export default OrderForm;
