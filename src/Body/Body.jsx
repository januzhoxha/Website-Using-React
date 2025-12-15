import React from "react";
import Dashboard from "./images/134522769-dashboard-vector-icon-graphic-symbol-simple-flat-design-for-web-or-mobile-app.jpg"
import Sales from "./images/download.png";
import Catalog from "./images/17840-200.png";
import Customers from "./images/people-icon-design-template-illustration-in-trendy-flat-style-group-of-people-flat-icon-replaceable-design-vector.jpg"
import Comment from "./images/1380338.png";
import Stock from "./images/istockphoto-528219721-612x612.jpg";
import Cart from "./images/5c99cc326ab829e1b6dacd3521141eca.jpg";
import Red from "./images/images (2).png";
import Peoples from "./images/images (3).png";
import Profile1 from "./images/download.jpeg";
import Profile2 from "./images/download (1).jpeg";
import Mark from "./images/download (2).jpeg";
import Jack from "./images/download (4).jpeg";
import Pew from "./images/download (1).png";

import "./Body.css";

export default function Body() {
    return (
        <div className="body">
            <div className="body-left">
                <ul>
                    <li><img className="Dash" src={Dashboard} alt="" /> Dashboard</li>
                    <li><img className="Sales" src={Sales} alt="" /> Sales</li>
                    <li><img className="Cat" src={Catalog} alt="" /> Catalog</li>
                    <li><img className="Cus" src={Customers} alt="" /> Customers</li>
                    <li><img className="Com" src={Comment} alt="" /> Comment</li>
                </ul>
            </div>
            <div className="body-upper">
                <ul>
                    <li>
                        <img className="Stocks" src={Stock} alt="" />
                        <h3>Monthly Revenue</h3>
                        <p>1 385 $US</p>
                    </li>
                    <li>
                        <img className="Carts" src={Cart} alt="" />
                        <h3>New Orders</h3>
                        <p>12</p>
                    </li>
                    <li className="Move">
                        <img className="Reds" src={Red} alt="" />
                        <h3>Pending Reviews</h3>
                        <p>3</p>
                        <div className="Reds--information">
                            <div className="Reds--information1">
                                <img className="Reds-photo1" src={Profile1} alt="" />
                                <p>At eaque omnis. Dolores <br />
                                laborum nihil occaecati...</p>
                            </div>
                            <div className="Reds--information2">
                                <img className="Reds-photo2" src={Profile2} alt="" />
                                <p>Autem consequuntur <br />
                                dolores. Ut sit aut eum...</p>
                            </div>
                            <div className="Reds--information3">
                                <img className="Red-photo3" src={Profile1} alt="" />
                                <p>Harum quos <br />
                                exercitationem inventor...</p>
                            </div>
                        </div>
                    </li>
                    <li>
                        <img className="People" src={Peoples} alt="" />
                        <h3>New Customers</h3>
                        <p>9</p>
                        <div className="Green-information">
                            <div className="Green-information1">
                                <img className="M" src={Mark} alt="" />
                                <p>Cedrick Kirilin</p>
                            </div>
                            <div className="Green-information2">
                                <img className="J" src={Jack} alt="" />
                                <p>Alessandra Simonis</p>
                            </div>
                            <div className="Green-information3">
                                <img className="P" src={Pew} alt="" />
                                <p>Lempi Gorczany</p>
                            </div>
                            <div className="Green-information4">
                                <img className="M" src={Mark} alt="" />
                                <p>Loma Quigley</p>
                            </div>
                            <div className="Green-information5">
                                <img className="J" src={Jack} alt="" />
                                <p>Donnell Nienow</p>
                            </div>
                            <div className="Green-information6">
                                <img className="P" src={Pew} alt="" />
                                <p>Ross Lockman</p>
                            </div>
                            <div className="Green-information7">
                                <img className="M" src={Mark} alt="" />
                                <p>Vidal Kuhman</p>
                            </div>
                            <div className="Green-information8">
                                <img className="P" src={Pew} alt="" />
                                <p>Bro Code</p>
                            </div>
                            <div className="Green-information9">
                                <img className="J" src={Jack} alt="" />
                                <p>Java time</p>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}