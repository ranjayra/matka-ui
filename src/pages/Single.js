import React, { useState } from "react";
import "./Single.css"; // ← CSS अलग से import

function Single() {
    const [digits, setDigits] = useState([0, 0, 0]);
    const [singleResult, setSingleResult] = useState(null);

    const generateMatkaNumber = () => {
        // 3 random digits 0-9
        const d1 = Math.floor(Math.random() * 10);
        const d2 = Math.floor(Math.random() * 10);
        const d3 = Math.floor(Math.random() * 10);

        setDigits([d1, d2, d3]);

        // sum निकालो
        const total = d1 + d2 + d3;

        // last digit (Matka Single)
        const lastDigit = total % 10;

        setSingleResult(lastDigit);
    };

    return ( <
        div className = "single-page" >
        <
        div className = "single-card" >
        <
        h1 > 🎲MATKA SINGLE < /h1> <
        div className = "subtitle" > Number Generator(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        button className = "generate-btn"
        onClick = { generateMatkaNumber } > 🔄GENERATE MATKA NUMBER <
        /button>

        {
            singleResult !== null && ( <
                div className = "result-area" >
                <
                div className = "digits-section" >
                <
                div className = "label" > 📌SELECTED 3 DIGITS < /div> <
                div className = "digits" > { digits[0] }   { digits[1] }   { digits[2] } <
                /div> <
                /div>

                <
                div className = "sum-section" >
                <
                div className = "label" > ➕SUM < /div> <
                div className = "sum-number" > { digits[0] } + { digits[1] } + { digits[2] } = { digits[0] + digits[1] + digits[2] } <
                /div> <
                /div>

                <
                div className = "single-result" >
                <
                div className = "label" > 🎯MATKA SINGLE < /div> <
                div className = "result-big" > { singleResult } < /div> <
                /div> <
                /div>
            )
        }

        <
        div className = "footer-message" > 📜Matka calculation: (digit1 + digit2 + digit3) का last digit = Single <
        /div> <
        /div> <
        /div>
    );
}

export default Single;