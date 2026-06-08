import React from "react";
import "./GameFeatures.css";

function GameFeatures() {

    const gameRates = [
        { name: "SINGLE", rate: "₹ 10 ka ₹ 95" },
        { name: "JODI", rate: "₹ 10 ka ₹ 950" },
        { name: "SINGLE PATTI", rate: "₹ 10 ka ₹ 1400" },
        { name: "DOUBLE PATTI", rate: "₹ 10 ka ₹ 2800" },
        { name: "TRIPPLE PATTI", rate: "₹ 10 ka ₹ 8000" },
        { name: "HALF SANGAM", rate: "₹ 10 ka ₹ 10000" },
        { name: "FULL SANGAM", rate: "₹ 10 ka ₹ 100000" },
    ];

    return ( <
        div className = "rates-section" >

        <
        h1 className = "rates-title" >
        Online Matka Play Full Rates <
        /h1>

        <
        p className = "rates-subtitle" >
        Enjoy the best rates in the market, Full rate play matka online is at the hands of your finger tips. <
        /p>

        <
        div className = "rates-container" >

        {
            gameRates.map((item, index) => ( <
                div className = "rate-card"
                key = { index } >

                <
                div className = "left-side" > ♠{ item.name } <
                /div>

                <
                div className = "right-side" > { item.rate } <
                /div>

                <
                /div>
            ))
        }

        <
        /div>

        <
        /div>
    );
}

export default GameFeatures;