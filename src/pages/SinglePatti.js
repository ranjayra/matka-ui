import React, { useState } from "react";
import "./SinglePatti.css";

function SinglePatti() {
    const [selectedDigits, setSelectedDigits] = useState([0, 0, 0]);
    const [sumResult, setSumResult] = useState(null);
    const [singleDigit, setSingleDigit] = useState(null);
    const [pattiNumber, setPattiNumber] = useState(null);

    // Patti/Panna बनाने का तरीका:
    // 3 digits लो → उनका 3 अंकों का original number ही PATTI है
    // साथ ही single digit (last digit of sum) भी निकलता है

    const generatePatti = () => {
        // 3 random digits 0-9
        const d1 = Math.floor(Math.random() * 10);
        const d2 = Math.floor(Math.random() * 10);
        const d3 = Math.floor(Math.random() * 10);

        setSelectedDigits([d1, d2, d3]);

        // Sum निकालो
        const total = d1 + d2 + d3;
        setSumResult(total);

        // Single digit (last digit of sum)
        const single = total % 10;
        setSingleDigit(single);

        // PATTI = तीनों digits को साथ लिखो (3 अंकों की संख्या)
        const patti = `${d1}${d2}${d3}`;
        setPattiNumber(patti);
    };

    // Patti के types के बारे में जानकारी (educational)
    const getPattiType = () => {
        if (!selectedDigits) return "";

        const [a, b, c] = selectedDigits;

        if (a === b && b === c) {
            return "🔴 Triple Patti (तिपट्टी)";
        } else if (a === b || b === c || a === c) {
            return "🟠 Double Patti (डबल)";
        } else {
            return "🟢 Single Patti (सिंगल)";
        }
    };

    return ( <
        div className = "patti-page" >
        <
        div className = "patti-card" >
        <
        h1 > 🎲SINGLE PATTI / PANNA < /h1> <
        div className = "subtitle" > 3 - Digit Patti Generator(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        button className = "generate-btn"
        onClick = { generatePatti } > 🔄GENERATE PATTI <
        /button>

        {
            pattiNumber !== null && ( <
                div className = "result-area" > { /* Selected 3 Digits */ } <
                div className = "digits-box" >
                <
                div className = "section-title" > 📌SELECTED 3 DIGITS < /div> <
                div className = "digits-large" > { selectedDigits[0] }   { selectedDigits[1] }   { selectedDigits[2] } <
                /div> <
                div style = {
                    { fontSize: "0.8rem", marginTop: "8px" } } >
                Type: { getPattiType() } <
                /div> <
                /div>

                { /* Sum */ } <
                div className = "sum-box" >
                <
                div className = "section-title" > ➕SUM OF DIGITS < /div> <
                div className = "sum-value" > { selectedDigits[0] } + { selectedDigits[1] } + { selectedDigits[2] } = { sumResult } <
                /div> <
                /div>

                { /* Single Digit */ } <
                div className = "single-box" >
                <
                div className = "section-title" > 🎯SINGLE DIGIT < /div> <
                div className = "single-value" > { singleDigit } <
                /div> <
                div style = {
                    { fontSize: "0.7rem", color: "#888" } } >
                (Last digit of sum: { sumResult } % 10 = { singleDigit }) <
                /div> <
                /div>

                { /* PATTI / PANNA Result */ } <
                div className = "patti-result" >
                <
                div className = "patti-label" > 🔢PATTI / PANNA(3 अंक) < /div> <
                div className = "patti-number" > { pattiNumber } <
                /div> <
                div className = "patti-desc" >
                यह आपकी 3 अंकों की PATTI है <
                /div> <
                /div> <
                /div>
            )
        }

        { /* Educational Information */ } <
        div className = "patti-table" >
        <
        h4 > 📖PATTI के प्रकार(Educational) < /h4> <
        div className = "table-grid" >
        <
        div className = "table-item" > < strong > Single Patti: < /strong> सभी digits अलग (जैसे 1-2-3)</div >
        <
        div className = "table-item" > < strong > Double Patti: < /strong> दो digits same (जैसे 1-1-2)</div >
        <
        div className = "table-item" > < strong > Triple Patti: < /strong> तीनों digits same (जैसे 5-5-5)</div >
        <
        /div> <
        /div>

        <
        div className = "footer-message" > 📜PATTI नियम: 3 digits का original number ही PATTI / PANNA कहलाता है < br / >
        Single Digit = (d1 + d2 + d3) का अंतिम अंक <
        /div> <
        /div> <
        /div>
    );
}

export default SinglePatti;