import React, { useState } from "react";
import "./TriplePatti.css";

function TriplePatti() {
    const [tripleDigit, setTripleDigit] = useState(null);
    const [selectedDigits, setSelectedDigits] = useState([0, 0, 0]);
    const [sumResult, setSumResult] = useState(null);
    const [singleDigit, setSingleDigit] = useState(null);
    const [pattiNumber, setPattiNumber] = useState(null);

    // सभी Triple Patti (0-9 तक)
    const allTriplePattis = [
        { digit: 0, patti: "000", name: "Zero Triple" },
        { digit: 1, patti: "111", name: "One Triple" },
        { digit: 2, patti: "222", name: "Two Triple" },
        { digit: 3, patti: "333", name: "Three Triple" },
        { digit: 4, patti: "444", name: "Four Triple" },
        { digit: 5, patti: "555", name: "Five Triple" },
        { digit: 6, patti: "666", name: "Six Triple" },
        { digit: 7, patti: "777", name: "Seven Triple" },
        { digit: 8, patti: "888", name: "Eight Triple" },
        { digit: 9, patti: "999", name: "Nine Triple" }
    ];

    // Triple Patti Generate करें
    const generateTriplePatti = () => {
        // 0-9 के बीच कोई एक random digit चुनें (Triple Patti के लिए)
        const randomDigit = Math.floor(Math.random() * 10);

        // तीनों digits same रखें
        const d1 = randomDigit;
        const d2 = randomDigit;
        const d3 = randomDigit;

        setTripleDigit(randomDigit);
        setSelectedDigits([d1, d2, d3]);

        // Sum निकालो (d1 + d2 + d3)
        const total = d1 + d2 + d3;
        setSumResult(total);

        // Single digit (last digit of sum)
        const single = total % 10;
        setSingleDigit(single);

        // PATTI = तीनों digits को साथ लिखो
        const patti = `${d1}${d2}${d3}`;
        setPattiNumber(patti);
    };

    // Specific Triple Patti सेट करें (list से click करने पर)
    const setSpecificTriple = (digit) => {
        setTripleDigit(digit);
        setSelectedDigits([digit, digit, digit]);

        const total = digit + digit + digit;
        setSumResult(total);

        const single = total % 10;
        setSingleDigit(single);

        const patti = `${digit}${digit}${digit}`;
        setPattiNumber(patti);
    };

    return ( <
        div className = "triple-page" >
        <
        div className = "triple-card" >
        <
        h1 > ⭐TRIPLE PATTI / तिपट्टी < /h1> <
        div className = "subtitle" > 3 Same Digits Patti Generator(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        div className = "triple-badge" > 🔥तीनों एक समान🔥 <
        /div>

        <
        button className = "generate-btn"
        onClick = { generateTriplePatti } > 🎲GENERATE RANDOM TRIPLE PATTI <
        /button>

        {
            pattiNumber !== null && ( <
                div className = "result-area" > { /* Triple Digits Display */ } <
                div className = "triple-digits-box" >
                <
                div className = "triple-label" > 🎯TRIPLE DIGITS < /div> <
                div className = "triple-digit" > { selectedDigits[0] }  { selectedDigits[1] }  { selectedDigits[2] } <
                /div> <
                div style = {
                    { fontSize: "0.8rem", marginTop: "8px", color: "#ffcc00" } } > ⭐SAME DIGIT - TRIPLE PATTI⭐ <
                /div> <
                /div>

                { /* Sum */ } <
                div className = "sum-box" >
                <
                div className = "section-title"
                style = {
                    { fontSize: "0.85rem", color: "#888" } } > ➕SUM OF DIGITS < /div> <
                div className = "sum-value" > { selectedDigits[0] } + { selectedDigits[1] } + { selectedDigits[2] } = { sumResult } <
                /div> <
                /div>

                { /* Single Digit */ } <
                div className = "single-box" >
                <
                div className = "section-title"
                style = {
                    { fontSize: "0.85rem", color: "#888" } } > 🎯SINGLE DIGIT < /div> <
                div className = "single-value" > { singleDigit } <
                /div> <
                div style = {
                    { fontSize: "0.7rem", color: "#888" } } >
                (Last digit of sum: { sumResult } % 10 = { singleDigit }) <
                /div> <
                /div>

                { /* TRIPLE PATTI Result */ } <
                div className = "triple-result" >
                <
                div className = "triple-result-label" > 🔢TRIPLE PATTI / PANNA < /div> <
                div className = "triple-patti-number" > { pattiNumber } <
                /div> <
                div className = "triple-star" > ⭐⭐⭐TRIPLE PATTI⭐⭐⭐ <
                /div> <
                div style = {
                    { fontSize: "0.7rem", color: "#ffcc80", marginTop: "8px" } } > { tripleDigit }
                का Triple Patti: { tripleDigit } { tripleDigit } { tripleDigit } <
                /div> <
                /div> <
                /div>
            )
        }

        { /* All Triple Pattis List */ } <
        div className = "triple-list" >
        <
        h4 > 📋सभी TRIPLE PATTI(तिपट्टी) < /h4> <
        div className = "triple-grid" > {
            allTriplePattis.map((item) => ( <
                div key = { item.digit }
                className = "triple-item"
                onClick = {
                    () => setSpecificTriple(item.digit) }
                style = {
                    { cursor: "pointer" } } >
                { item.patti } <
                /div>
            ))
        } <
        /div> <
        div style = {
            { fontSize: "0.65rem", marginTop: "10px", color: "#aaa", textAlign: "center" } } >
        किसी भी Triple Patti पर क्लिक करें— सीधा सेट हो जाएगा <
        /div> <
        /div>

        <
        div className = "footer-message" > 📜TRIPLE PATTI नियम: तीनों digits एक समान हों(000, 111, 222, ..., 999) < br / >
        Single Digit = (d + d + d) का अंतिम अंक = (3 d) % 10 <
        /div> <
        /div> <
        /div>
    );
}

export default TriplePatti;