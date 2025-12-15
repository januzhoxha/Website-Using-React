import React from "react";
import Hamburger from "./images/images (1).png";
import Refresh from "./images/free-refresh-icon-3104-thumb.png";
import Profile from "./images/images (1).jpeg";
import "./Header.css"


export default function Header() {
    return (
        <div className="header-nav">
            <div className="header-nav--lines">
                <img src={Hamburger} alt="" />
            </div>
            <h1 className="First-Title">~POSTERS GALORE~</h1>
            <div className="header-nav--images">
                <img src={Refresh} alt="" />
                <img src={Profile} alt="" />
            </div>
        </div>
    )
}