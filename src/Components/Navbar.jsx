import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
return (
    <>
        <nav className="navbar navbar-expand-sm navbar-light bg-light">
            <div class="container">
                <Link to="/" className="navbar-brand" href="#">Products</Link>
                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapsibleNavId"
                    aria-controls="collapsibleNavId"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="collapsibleNavId">
                    <ul className="navbar-nav me-auto mt-2 mt-lg-0">
                        <li class="nav-item">
                            <NavLink to="/" className="nav-link active" href="#" aria-current="page"
                                >Home
                                <span className="visually-hidden">(current)</span></NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/about" className="nav-link" href="#">About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/contact" className="nav-link" href="#">Contact</NavLink>
                        </li>
                                                <li className="nav-item">
                            <NavLink to="/" className="nav-link" href="#">Products</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </>
);
}

export default Navbar;
