import React from "react";
import Man from "./images/happy-male-entrepreneur-working-computer-office_637285-6738.avif";
import Home from "./images/home-icon-house-icon-illustration-perfect-for-all-project-vector.jpg";
import Code from "./images/images (4).png";
import "./Ending.css";


export default function Ending() {
    return(
        <div className="hero">
                <img src={Man} alt="" />
                <h2>Welcome to react-admin demo</h2>
                <p>This is the admin of an imaginary poster shop.Feel free to explore and modify the <br />
                data - it's local to your computer, and will reset each time you reload.</p>
                <div className="some-stuff">
                    <p><img className="Home" src={Home} alt="" /> REACT-ADMIN SITE </p>
                    <p><img className="Code" src={Code} alt="" /> SOURCE FOR THIS DEMO</p>
                </div>
            </div>
    )
}