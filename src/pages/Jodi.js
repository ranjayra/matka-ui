import React, { useState } from "react";
import "./Jodi.css";

function Jodi() {
    // Open के लिए state
    const [openDigits, setOpenDigits] = useState([0, 0, 0]);
    const [openSingle, setOpenSingle] = useState(null);

    // Close के लिए state
    const [closeDigits, setCloseDigits] = useState([0, 0, 0]);
    const [closeSingle, setCloseSingle] = useState(null);

    const generateJodi = () => {
        // ========== OPEN (खुला) नंबर बनाएं ==========
        const openD1 = Math.floor(Math.random() * 10);
        const openD2 = Math.floor(Math.random() * 10);
        const openD3 = Math.floor(Math.random() * 10);
        setOpenDigits([openD1, openD2, openD3]);

        const openSum = openD1 + openD2 + openD3;
        const openLastDigit = openSum % 10;
        setOpenSingle(openLastDigit);

        // ========== CLOSE (बंद) नंबर बनाएं ==========
        const closeD1 = Math.floor(Math.random() * 10);
        const closeD2 = Math.floor(Math.random() * 10);
        const closeD3 = Math.floor(Math.random() * 10);
        setCloseDigits([closeD1, closeD2, closeD3]);

        const closeSum = closeD1 + closeD2 + closeD3;
        const closeLastDigit = closeSum % 10;
        setCloseSingle(closeLastDigit);
    };

    // Jodi = Open का Single + Close का Single (दो अंकों की संख्या)
    const getJodiNumber = () => {
        if (openSingle !== null && closeSingle !== null) {
            return `${openSingle}${closeSingle}`;
        }
        return null;
    };

    return ( <
        div className = "jodi-page" >
        <
        div className = "jodi-card" >
        <
        h1 > 🎯MATKA JODI < /h1> <
        div className = "subtitle" > Open + Close Pair Generator(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        button className = "generate-btn"
        onClick = { generateJodi } > 🔄GENERATE JODI <
        /button>

        {
            (openSingle !== null && closeSingle !== null) && ( <
                div className = "result-area" > { /* OPEN SECTION */ } <
                div className = "open-section" >
                <
                div className = "section-title" > 📌OPEN(खुला) < /div> <
                div className = "open-digits" > { openDigits[0] }   { openDigits[1] }   { openDigits[2] } <
                /div> <
                div className = "section-title"
                style = {
                    { marginTop: "10px" } } > ➕Sum = { openDigits[0] + openDigits[1] + openDigits[2] } <
                /div> <
                div className = "open-single" >
                Single: { openSingle } <
                /div> <
                /div>

                { /* CLOSE SECTION */ } <
                div className = "close-section" >
                <
                div className = "section-title" > 📌CLOSE(बंद) < /div> <
                div className = "close-digits" > { closeDigits[0] }   { closeDigits[1] }   { closeDigits[2] } <
                /div> <
                div className = "section-title"
                style = {
                    { marginTop: "10px" } } > ➕Sum = { closeDigits[0] + closeDigits[1] + closeDigits[2] } <
                /div> <
                div className = "close-single" >
                Single: { closeSingle } <
                /div> <
                /div>

                { /* JODI RESULT */ } <
                div className = "jodi-result" >
                <
                div className = "jodi-label" > 🎲JODI(जोड़ी) < /div> <
                div className = "jodi-number" > { getJodiNumber() } <
                /div> <
                div className = "jodi-description" > { openSingle }(Open) + { closeSingle }(Close) = { getJodiNumber() } <
                /div> <
                /div> <
                /div>
            )
        }

        <
        div className = "footer-message" > 📜Jodi बनने का तरीका: Open का Single + Close का Single = दो अंकों की Jodi <
        /div> <
        /div> <
        /div>
    );
}

export default Jodi;