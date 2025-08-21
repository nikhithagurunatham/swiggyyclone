import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState } from 'react';
function Navbar() {
const cartLength = useSelector((state)=>{
        return state.cart.items.length
    })
    return (
        <div>
            <nav className="nav">
                <Link to="/">
                    <img 
                        className="logo" 
                        src="https://tse2.mm.bing.net/th/id/OIP.0KuvW5b7W3js-U-yOHLD_QHaHa?pid=Api&P=0&h=180" 
                        alt="Swiggy logo" 
                    />
                </Link>
                <ul>
                    <li><Link to="#"><i className="bi bi-tv"></i> Swiggy corporate</Link></li>
                    <li><Link to="/search"><i className="bi bi-search"></i> Search</Link></li>
                    <li><Link to="#"><i className="bi bi-gift"></i> Offers</Link></li>
                    <li><Link to="#"><i className="bi bi-question-circle-fill"></i> Help</Link></li>
                    <li><Link to="#"><i className="bi bi-person-circle"></i> Nikhitha</Link></li>
                    <li><Link to="/Cart"><i className="bi bi-cart-check-fill"></i> Cart {cartLength}</Link></li>
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;
