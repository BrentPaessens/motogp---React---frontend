import { Link } from 'react-router-dom';

import { useAuth0 } from "@auth0/auth0-react";

function Layout({ children, title }) {
    const { loginWithRedirect, logout, isAuthenticated, error, user } = useAuth0();

    return (
        <>
            {/* Header */}
            <header>
                <nav className="navbar navbar-expand-sm navbar-light bg-white border-bottom box-shadow mb-3">
                    <div className="container-fluid">
                        <Link className="navbar-brand" to="/">MotoGP</Link>
                        <div className="navbar-collapse collapse d-sm-inline-flex justify-content-between">
                            <ul className="navbar-nav flex-grow-1">
                                <li className="nav-item">
                                    <Link className="nav-link text-dark" to="/">Home</Link>
                                </li>
                                { isAuthenticated && 
                                <li className="nav-item">
                                    <Link className="nav-link text-dark" to="/list_tickets">Tickets </Link>
                                </li>
                                }
                            </ul>
                        </div>

                        <div className="d-flex align-items-center">
                            <span style={{ color: "red" }}>{error && <>Error: {error.message}</>}</span>
                            <span style={{ color: "green" }} className="me-3">{user && <>User: {user.email + " - " + user.name}</>}</span>
                            {isAuthenticated ? (
                            <>
                                <Link
                                    className="nav-link text-dark"
                                    onClick={() => logout({ returnTo: window.location.origin })}
                                >
                                    Logout
                                </Link>
                            </>
                            ) : (
                                <Link
                                    className="nav-link text-dark"
                                    onClick={() => loginWithRedirect()}
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
                </nav>
            </header>

            {/* Main Content */}
            <main role="main" className="container pb-3">
                <h1>{title}</h1>
                {children}
            </main>

            {/* Footer */}
            <footer className="border-top footer text-muted">
                <div className="container">
                    &copy; MotoGP&trade; World Championship - MotoGP
                </div>
            </footer>

            {/* Bootstrap JS */}
            <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
        </>
    );
};

export default Layout;