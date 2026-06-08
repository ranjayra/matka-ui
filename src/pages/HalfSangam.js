import React, { useState } from "react";
import "./HalfSangam.css";

function HalfSangam() {
    // Sangam Type: 'patti-single' = Open Patti + Close Single, 'single-patti' = Open Single + Close Patti
    const [sangamType, setSangamType] = useState("patti-single");

    // Open के लिए state
    const [openDigits, setOpenDigits] = useState([0, 0, 0]);
    const [openSingle, setOpenSingle] = useState(null);
    const [openPatti, setOpenPatti] = useState(null);

    // Close के लिए state
    const [closeDigits, setCloseDigits] = useState([0, 0, 0]);
    const [closeSingle, setCloseSingle] = useState(null);
    const [closePatti, setClosePatti] = useState(null);

    // Half Sangam Result
    const [halfSangam, setHalfSangam] = useState(null);

    // 3 digits से Patti और Single निकालने का function
    const calculateFromDigits = (d1, d2, d3) => {
        const patti = `${d1}${d2}${d3}`;
        const sum = d1 + d2 + d3;
        const single = sum % 10;
        return { patti, single, sum };
    };

    // Random Digits Generate (0-9)
    const getRandomDigit = () => Math.floor(Math.random() * 10);

    // Generate Random Patti with type (Single/Double/Triple possible)
    const generateRandomPatti = () => {
        const type = Math.floor(Math.random() * 3); // 0=Single, 1=Double, 2=Triple

        if (type === 2) {
            // Triple Patti
            const digit = getRandomDigit();
            return [digit, digit, digit];
        } else if (type === 1) {
            // Double Patti
            const sameDigit = getRandomDigit();
            let diffDigit = getRandomDigit();
            while (diffDigit === sameDigit) diffDigit = getRandomDigit();

            const patterns = [
                [sameDigit, sameDigit, diffDigit],
                [sameDigit, diffDigit, sameDigit],
                [diffDigit, sameDigit, sameDigit]
            ];
            return patterns[Math.floor(Math.random() * 3)];
        } else {
            // Single Patti (सभी digits अलग)
            let d1 = getRandomDigit();
            let d2 = getRandomDigit();
            let d3 = getRandomDigit();
            while (d1 === d2 || d2 === d3 || d1 === d3) {
                d1 = getRandomDigit();
                d2 = getRandomDigit();
                d3 = getRandomDigit();
            }
            return [d1, d2, d3];
        }
    };

    // Half Sangam Generate करें
    const generateHalfSangam = () => {
        // Open के लिए random digits
        const openRandoms = generateRandomPatti();
        const [od1, od2, od3] = openRandoms;
        const openResult = calculateFromDigits(od1, od2, od3);

        setOpenDigits([od1, od2, od3]);
        setOpenPatti(openResult.patti);
        setOpenSingle(openResult.single);

        // Close के लिए random digits
        const closeRandoms = generateRandomPatti();
        const [cd1, cd2, cd3] = closeRandoms;
        const closeResult = calculateFromDigits(cd1, cd2, cd3);

        setCloseDigits([cd1, cd2, cd3]);
        setClosePatti(closeResult.patti);
        setCloseSingle(closeResult.single);

        // Half Sangam according to type
        if (sangamType === "patti-single") {
            // Open Patti + Close Single
            setHalfSangam(`${openResult.patti} - ${closeResult.single}`);
        } else {
            // Open Single + Close Patti
            setHalfSangam(`${openResult.single} - ${closeResult.patti}`);
        }
    };

    // Specific example सेट करें
    const setExample = (type, open, close) => {
        setSangamType(type);

        if (type === "patti-single") {
            // open = patti string (3 digits), close = single digit
            const openDigitsArr = open.split("").map(Number);
            setOpenDigits(openDigitsArr);
            const openCalc = calculateFromDigits(openDigitsArr[0], openDigitsArr[1], openDigitsArr[2]);
            setOpenPatti(openCalc.patti);
            setOpenSingle(openCalc.single);

            const closeSingleNum = parseInt(close);
            // Close के लिए random digits बनाएं जिनका single = दिया गया हो
            let closeD1, closeD2, closeD3;
            do {
                closeD1 = getRandomDigit();
                closeD2 = getRandomDigit();
                closeD3 = getRandomDigit();
            } while (((closeD1 + closeD2 + closeD3) % 10) !== closeSingleNum);

            setCloseDigits([closeD1, closeD2, closeD3]);
            const closeCalc = calculateFromDigits(closeD1, closeD2, closeD3);
            setClosePatti(closeCalc.patti);
            setCloseSingle(closeCalc.single);

            setHalfSangam(`${openCalc.patti} - ${closeSingleNum}`);
        } else {
            // open = single digit, close = patti string
            const openSingleNum = parseInt(open);
            const closeDigitsArr = close.split("").map(Number);
            setCloseDigits(closeDigitsArr);
            const closeCalc = calculateFromDigits(closeDigitsArr[0], closeDigitsArr[1], closeDigitsArr[2]);
            setClosePatti(closeCalc.patti);
            setCloseSingle(closeCalc.single);

            // Open के लिए random digits बनाएं जिनका single = दिया गया हो
            let openD1, openD2, openD3;
            do {
                openD1 = getRandomDigit();
                openD2 = getRandomDigit();
                openD3 = getRandomDigit();
            } while (((openD1 + openD2 + openD3) % 10) !== openSingleNum);

            setOpenDigits([openD1, openD2, openD3]);
            const openCalc = calculateFromDigits(openD1, openD2, openD3);
            setOpenPatti(openCalc.patti);
            setOpenSingle(openCalc.single);

            setHalfSangam(`${openSingleNum} - ${closeCalc.patti}`);
        }
    };

    // Examples for Half Sangam
    const examples = [
        { type: "patti-single", open: "123", close: "5", label: "123-5" },
        { type: "patti-single", open: "456", close: "2", label: "456-2" },
        { type: "patti-single", open: "789", close: "8", label: "789-8" },
        { type: "patti-single", open: "112", close: "3", label: "112-3" },
        { type: "patti-single", open: "555", close: "0", label: "555-0" },
        { type: "single-patti", open: "6", close: "123", label: "6-123" },
        { type: "single-patti", open: "4", close: "456", label: "4-456" },
        { type: "single-patti", open: "9", close: "789", label: "9-789" },
        { type: "single-patti", open: "1", close: "112", label: "1-112" },
        { type: "single-patti", open: "7", close: "555", label: "7-555" }
    ];

    // Get current formula text
    const getFormulaText = () => {
        if (sangamType === "patti-single") {
            return "🎯 HALF SANGAM = OPEN PATTI + CLOSE SINGLE";
        } else {
            return "🎯 HALF SANGAM = OPEN SINGLE + CLOSE PATTI";
        }
    };

    return ( <
        div className = "halfsangam-page" >
        <
        div className = "halfsangam-card" >
        <
        h1 > 🌊HALF SANGAM / हाफ संगम < /h1> <
        div className = "subtitle" > Patti + Single Combination(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        div className = "sangam-badge" > 🌊Open + Close का आधा संगम🌊 <
        /div>

        { /* Type Selector */ } <
        div className = "type-selector" >
        <
        button className = { `type-btn ${sangamType === "patti-single" ? "active" : ""}` }
        onClick = {
            () => setSangamType("patti-single") } >
        📦OPEN PATTI + 🎯CLOSE SINGLE <
        /button> <
        button className = { `type-btn ${sangamType === "single-patti" ? "active" : ""}` }
        onClick = {
            () => setSangamType("single-patti") } >
        🎯OPEN SINGLE + 📦CLOSE PATTI <
        /button> <
        /div>

        <
        button className = "generate-btn"
        onClick = { generateHalfSangam } > 🌊GENERATE HALF SANGAM <
        /button>

        {
            halfSangam !== null && ( <
                div className = "result-area" > { /* OPEN Section */ } <
                div className = "open-section" >
                <
                div className = "open-title" > 📌OPEN(खुला) < /div> <
                div className = "open-patti" >
                <
                div style = {
                    { fontSize: "0.7rem", color: "#888" } } > PATTI(3 अंक) < /div> <
                div className = "patti-digits" > { openPatti } < /div> <
                div style = {
                    { fontSize: "0.65rem", marginTop: "5px" } } >
                Digits: { openDigits[0] }, { openDigits[1] }, { openDigits[2] } <
                /div> <
                /div> <
                div className = "open-single" >
                <
                div style = {
                    { fontSize: "0.7rem", color: "#888" } } > SINGLE(अंतिम अंक) < /div> <
                div className = "single-digit-large" > { openSingle } < /div> <
                div style = {
                    { fontSize: "0.65rem" } } >
                Sum = { openDigits[0] + openDigits[1] + openDigits[2] } <
                /div> <
                /div> <
                /div>

                { /* VS Divider */ } <
                div style = {
                    { textAlign: "center", margin: "5px 0", fontSize: "1.2rem", fontWeight: "bold", color: "#f7971e" } } > ⚡+⚡
                <
                /div>

                { /* CLOSE Section */ } <
                div className = "close-section" >
                <
                div className = "close-title" > 📌CLOSE(बंद) < /div> <
                div className = "close-patti" >
                <
                div style = {
                    { fontSize: "0.7rem", color: "#888" } } > PATTI(3 अंक) < /div> <
                div className = "patti-digits" > { closePatti } < /div> <
                div style = {
                    { fontSize: "0.65rem", marginTop: "5px" } } >
                Digits: { closeDigits[0] }, { closeDigits[1] }, { closeDigits[2] } <
                /div> <
                /div> <
                div className = "close-single" >
                <
                div style = {
                    { fontSize: "0.7rem", color: "#888" } } > SINGLE(अंतिम अंक) < /div> <
                div className = "single-digit-large" > { closeSingle } < /div> <
                div style = {
                    { fontSize: "0.65rem" } } >
                Sum = { closeDigits[0] + closeDigits[1] + closeDigits[2] } <
                /div> <
                /div> <
                /div>

                { /* HALF SANGAM Result */ } <
                div className = "halfsangam-result" >
                <
                div className = "halfsangam-label" > 🌊HALF SANGAM < /div> <
                div className = "halfsangam-number" > { halfSangam } < /div> <
                div className = "halfsangam-desc" > {
                    sangamType === "patti-single" ?
                    `${openPatti} (Open Patti) + ${closeSingle} (Close Single)` :
                        `${openSingle} (Open Single) + ${closePatti} (Close Patti)`
                } <
                /div> <
                /div> <
                /div>
            )
        }

        { /* Formula Box */ } <
        div className = "formula-box" >
        <
        h4 > 📖FORMULA(सूत्र) < /h4> <
        div className = "formula-text" > { getFormulaText() } <
        /div> <
        /div>

        { /* Examples Section */ } <
        div className = "examples-section" >
        <
        h4 > 📋HALF SANGAM उदाहरण(Click to Set) < /h4> <
        div className = "examples-grid" > {
            examples.map((example, idx) => ( <
                div key = { idx }
                className = "example-card"
                onClick = {
                    () => setExample(example.type, example.open, example.close) }
                style = {
                    { cursor: "pointer" } } >
                { example.label } <
                /div>
            ))
        } <
        /div> <
        div style = {
            { fontSize: "0.65rem", marginTop: "10px", color: "#aaa", textAlign: "center" } } >
        किसी भी उदाहरण पर क्लिक करें— वही Half Sangam सेट हो जाएगा <
        /div> <
        /div>

        <
        div className = "footer-message" > 📜HALF SANGAM नियम: Open का Patti + Close का Single या Open का Single + Close का Patti < br / >
        Full Sangam = Open Patti + Close Patti(दोनों तरफ 3 - 3 अंक) <
        /div> <
        /div> <
        /div>
    );
}

export default HalfSangam;