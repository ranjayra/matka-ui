import React, { useState } from "react";
import "./DoublePatti.css";

function DoublePatti() {
    const [selectedDigits, setSelectedDigits] = useState([0, 0, 0]);
    const [sumResult, setSumResult] = useState(null);
    const [singleDigit, setSingleDigit] = useState(null);
    const [pattiNumber, setPattiNumber] = useState(null);
    const [doubleType, setDoubleType] = useState("");

    // Double Patti के example (कुछ common examples)
    const doubleExamples = [
        { patti: "112", digits: [1, 1, 2] },
        { patti: "121", digits: [1, 2, 1] },
        { patti: "211", digits: [2, 1, 1] },
        { patti: "223", digits: [2, 2, 3] },
        { patti: "232", digits: [2, 3, 2] },
        { patti: "322", digits: [3, 2, 2] },
        { patti: "334", digits: [3, 3, 4] },
        { patti: "343", digits: [3, 4, 3] },
        { patti: "433", digits: [4, 3, 3] },
        { patti: "445", digits: [4, 4, 5] },
        { patti: "454", digits: [4, 5, 4] },
        { patti: "544", digits: [5, 4, 4] },
        { patti: "556", digits: [5, 5, 6] },
        { patti: "565", digits: [5, 6, 5] },
        { patti: "655", digits: [6, 5, 5] },
        { patti: "667", digits: [6, 6, 7] },
        { patti: "676", digits: [6, 7, 6] },
        { patti: "766", digits: [7, 6, 6] },
        { patti: "778", digits: [7, 7, 8] },
        { patti: "787", digits: [7, 8, 7] },
        { patti: "877", digits: [8, 7, 7] },
        { patti: "889", digits: [8, 8, 9] },
        { patti: "898", digits: [8, 9, 8] },
        { patti: "988", digits: [9, 8, 8] },
        { patti: "990", digits: [9, 9, 0] },
        { patti: "909", digits: [9, 0, 9] },
        { patti: "099", digits: [0, 9, 9] },
        { patti: "001", digits: [0, 0, 1] },
        { patti: "010", digits: [0, 1, 0] },
        { patti: "100", digits: [1, 0, 0] }
    ];

    // ✅ अब इस variable का उपयोग किया जा रहा है (info के लिए)
    const doublePatterns = [
        "AAB", "ABA", "BAA",
        "112", "121", "211", "223", "232", "322",
        "334", "343", "433", "445", "454", "544",
        "556", "565", "655", "667", "676", "766",
        "778", "787", "877", "889", "898", "988",
        "990", "909", "099", "001", "010", "100"
    ];

    // Double Patti type check करें
    const checkDoubleType = (d1, d2, d3) => {
        if (d1 === d2 && d2 === d3) {
            return "Triple Patti (यह Triple है, Double नहीं)";
        } else if (d1 === d2 || d2 === d3 || d1 === d3) {
            if (d1 === d2) return `🔷 Double Patti: पहले दो digits same (${d1} = ${d2})`;
            if (d2 === d3) return `🔷 Double Patti: आखिरी दो digits same (${d2} = ${d3})`;
            if (d1 === d3) return `🔷 Double Patti: पहला और आखिरी same (${d1} = ${d3})`;
        }
        return "Single Patti (कोई double नहीं)";
    };

    // Random Double Patti Generate करें
    const generateDoublePatti = () => {
        const sameDigit = Math.floor(Math.random() * 10);
        let differentDigit = Math.floor(Math.random() * 10);

        while (differentDigit === sameDigit) {
            differentDigit = Math.floor(Math.random() * 10);
        }

        const positions = [
            [sameDigit, sameDigit, differentDigit],
            [sameDigit, differentDigit, sameDigit],
            [differentDigit, sameDigit, sameDigit]
        ];

        const randomPos = Math.floor(Math.random() * 3);
        const [d1, d2, d3] = positions[randomPos];

        setSelectedDigits([d1, d2, d3]);

        const total = d1 + d2 + d3;
        setSumResult(total);

        const single = total % 10;
        setSingleDigit(single);

        const patti = `${d1}${d2}${d3}`;
        setPattiNumber(patti);

        setDoubleType(checkDoubleType(d1, d2, d3));
    };

    const setSpecificDouble = (digits) => {
        const [d1, d2, d3] = digits;
        setSelectedDigits([d1, d2, d3]);

        const total = d1 + d2 + d3;
        setSumResult(total);

        const single = total % 10;
        setSingleDigit(single);

        const patti = `${d1}${d2}${d3}`;
        setPattiNumber(patti);

        setDoubleType(checkDoubleType(d1, d2, d3));
    };

    return ( <
        div className = "double-page" >
        <
        div className = "double-card" >
        <
        h1 > 🔷DOUBLE PATTI / डबल पट्टी < /h1> <
        div className = "subtitle" > Two Same Digits Patti Generator(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        div className = "double-badge" > 🔷दो digits एक समान🔷 <
        /div>

        { /* ✅ doublePatterns की जानकारी दिखाने के लिए छोटा सा बैज */ } <
        div style = {
            {
                fontSize: "0.65rem",
                color: "#666",
                marginBottom: "15px",
                background: "#f0f0f0",
                padding: "5px",
                borderRadius: "8px"
            }
        } > 📊कुल { doublePatterns.length }
        Double Patti patterns available <
        /div>

        <
        button className = "generate-btn"
        onClick = { generateDoublePatti } > 🎲GENERATE RANDOM DOUBLE PATTI <
        /button>

        {
            pattiNumber !== null && ( <
                div className = "result-area" >
                <
                div className = "digits-box" >
                <
                div className = "section-title"
                style = {
                    { fontSize: "0.85rem", color: "rgba(255,255,255,0.9)" } } > 📌SELECTED DIGITS <
                /div> <
                div className = "digits-large" > { selectedDigits[0] }  { selectedDigits[1] }  { selectedDigits[2] } <
                /div> <
                div className = "double-type" > { doubleType } <
                /div> <
                /div>

                <
                div className = "sum-box" >
                <
                div className = "section-title"
                style = {
                    { fontSize: "0.85rem", color: "#888" } } > ➕SUM OF DIGITS < /div> <
                div className = "sum-value" > { selectedDigits[0] } + { selectedDigits[1] } + { selectedDigits[2] } = { sumResult } <
                /div> <
                /div>

                <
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

                <
                div className = "double-result" >
                <
                div className = "double-result-label" > 🔢DOUBLE PATTI / PANNA < /div> <
                div className = "double-patti-number" > { pattiNumber } <
                /div> <
                div className = "double-star" > 🔷🔷DOUBLE PATTI🔷🔷 <
                /div> <
                div style = {
                    { fontSize: "0.7rem", color: "#b2ebf2", marginTop: "8px" } } >
                दो digits same हैं: { selectedDigits[0] }, { selectedDigits[1] }, { selectedDigits[2] } <
                /div> <
                /div> <
                /div>
            )
        }

        <
        div className = "examples-section" >
        <
        h4 > 📋कुछ DOUBLE PATTI उदाहरण(Click to Set) < /h4> <
        div className = "examples-grid" > {
            doubleExamples.slice(0, 16).map((example, idx) => ( <
                div key = { idx }
                className = "example-item"
                onClick = {
                    () => setSpecificDouble(example.digits) }
                style = {
                    { cursor: "pointer" } } >
                { example.patti } <
                /div>
            ))
        } <
        /div> <
        div style = {
            { fontSize: "0.65rem", marginTop: "10px", color: "#aaa", textAlign: "center" } } >
        किसी भी उदाहरण पर क्लिक करें— वही Double Patti सेट हो जाएगी <
        /div> <
        /div>

        <
        div className = "patterns-section" >
        <
        h4 > 📖DOUBLE PATTI के प्रकार(Educational) < /h4> <
        div className = "pattern-list" >
        <
        span className = "pattern-tag" > AAB(पहले दो same) < /span> <
        span className = "pattern-tag" > ABA(पहला - आखिरी same) < /span> <
        span className = "pattern-tag" > BAA(आखिरी दो same) < /span> <
        /div> <
        div style = {
            { fontSize: "0.7rem", marginTop: "10px", color: "#555", textAlign: "center" } } > 📌Example: A = 1, B = 2→ 112, 121, 211 तीनों Double Patti हैं <
        /div> <
        /div>

        <
        div className = "footer-message" > 📜DOUBLE PATTI नियम: तीन digits में से कोई दो digits एक समान हों < br / >
        Example: 112, 121, 211, 223, 232, 322, 334, 343, 433, आदि <
        /div> <
        /div> <
        /div>
    );
}

export default DoublePatti;