import React, { useState } from "react";
import "./FullSangam.css";

function FullSangam() {
    // Open के लिए state
    const [openDigits, setOpenDigits] = useState([0, 0, 0]);
    const [openSingle, setOpenSingle] = useState(null);
    const [openPatti, setOpenPatti] = useState(null);
    const [openSum, setOpenSum] = useState(null);

    // Close के लिए state
    const [closeDigits, setCloseDigits] = useState([0, 0, 0]);
    const [closeSingle, setCloseSingle] = useState(null);
    const [closePatti, setClosePatti] = useState(null);
    const [closeSum, setCloseSum] = useState(null);

    // Full Sangam Result
    const [fullSangam, setFullSangam] = useState(null);
    const [jodiFromSangam, setJodiFromSangam] = useState(null);

    // 3 digits से Patti, Single, Sum निकालने का function
    const calculateFromDigits = (d1, d2, d3) => {
        const patti = `${d1}${d2}${d3}`;
        const sum = d1 + d2 + d3;
        const single = sum % 10;
        return { patti, single, sum };
    };

    // Random Digit Generate (0-9)
    const getRandomDigit = () => Math.floor(Math.random() * 10);

    // Patti Type के हिसाब से Random Patti Generate करें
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

    // Get Patti Type Name
    const getPattiType = (d1, d2, d3) => {
        if (d1 === d2 && d2 === d3) return "Triple Patti";
        if (d1 === d2 || d2 === d3 || d1 === d3) return "Double Patti";
        return "Single Patti";
    };

    // Full Sangam Generate करें
    const generateFullSangam = () => {
        // Open के लिए random digits
        const openRandoms = generateRandomPatti();
        const [od1, od2, od3] = openRandoms;
        const openResult = calculateFromDigits(od1, od2, od3);

        setOpenDigits([od1, od2, od3]);
        setOpenPatti(openResult.patti);
        setOpenSingle(openResult.single);
        setOpenSum(openResult.sum);

        // Close के लिए random digits
        const closeRandoms = generateRandomPatti();
        const [cd1, cd2, cd3] = closeRandoms;
        const closeResult = calculateFromDigits(cd1, cd2, cd3);

        setCloseDigits([cd1, cd2, cd3]);
        setClosePatti(closeResult.patti);
        setCloseSingle(closeResult.single);
        setCloseSum(closeResult.sum);

        // Full Sangam = Open Patti + Close Patti
        const sangam = `${openResult.patti}-${closeResult.patti}`;
        setFullSangam(sangam);

        // Jodi = Open Single + Close Single
        const jodi = `${openResult.single}${closeResult.single}`;
        setJodiFromSangam(jodi);
    };

    // Specific example सेट करें
    const setExample = (openPattiStr, closePattiStr) => {
        const openDigitsArr = openPattiStr.split("").map(Number);
        const closeDigitsArr = closePattiStr.split("").map(Number);

        setOpenDigits(openDigitsArr);
        const openResult = calculateFromDigits(openDigitsArr[0], openDigitsArr[1], openDigitsArr[2]);
        setOpenPatti(openResult.patti);
        setOpenSingle(openResult.single);
        setOpenSum(openResult.sum);

        setCloseDigits(closeDigitsArr);
        const closeResult = calculateFromDigits(closeDigitsArr[0], closeDigitsArr[1], closeDigitsArr[2]);
        setClosePatti(closeResult.patti);
        setCloseSingle(closeResult.single);
        setCloseSum(closeResult.sum);

        setFullSangam(`${openResult.patti}-${closeResult.patti}`);
        setJodiFromSangam(`${openResult.single}${closeResult.single}`);
    };

    // Examples for Full Sangam
    const examples = [
        { open: "123", close: "456", label: "123-456" },
        { open: "789", close: "123", label: "789-123" },
        { open: "112", close: "334", label: "112-334" },
        { open: "555", close: "666", label: "555-666" },
        { open: "111", close: "222", label: "111-222" },
        { open: "123", close: "789", label: "123-789" },
        { open: "456", close: "112", label: "456-112" },
        { open: "789", close: "555", label: "789-555" },
        { open: "234", close: "567", label: "234-567" },
        { open: "999", close: "000", label: "999-000" }
    ];

    return ( <
        div className = "fullsangam-page" >
        <
        div className = "fullsangam-card" >
        <
        h1 > 🔱FULL SANGAM / फुल संगम < /h1> <
        div className = "subtitle" > Open Patti + Close Patti(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        div className = "sangam-badge" > 🔱पूरा संगम - दोनों तरफ PATTI🔱 <
        /div>

        <
        button className = "generate-btn"
        onClick = { generateFullSangam } > 🔱GENERATE FULL SANGAM <
        /button>

        {
            fullSangam !== null && ( <
                div className = "result-area" > { /* OPEN Section */ } <
                div className = "open-section" >
                <
                div className = "open-title" > 📌OPEN(खुला) - { getPattiType(openDigits[0], openDigits[1], openDigits[2]) } < /div> <
                div className = "open-details" >
                <
                div className = "open-patti-box" >
                <
                div className = "patti-label" > PATTI(3 अंक) < /div> <
                div className = "patti-digits" > { openPatti } < /div> <
                div style = {
                    { fontSize: "0.65rem", marginTop: "5px", color: "#888" } } >
                Digits: { openDigits[0] }, { openDigits[1] }, { openDigits[2] } <
                /div> <
                /div> <
                div className = "open-single-box" >
                <
                div className = "patti-label" > SINGLE(अंतिम अंक) < /div> <
                div className = "single-digit-large" > { openSingle } < /div> <
                div style = {
                    { fontSize: "0.65rem", marginTop: "5px", color: "#888" } } >
                Sum = { openSum } <
                /div> <
                /div> <
                /div> <
                /div>

                { /* Plus Divider */ } <
                div className = "plus-divider" > ✦+✦
                <
                /div>

                { /* CLOSE Section */ } <
                div className = "close-section" >
                <
                div className = "close-title" > 📌CLOSE(बंद) - { getPattiType(closeDigits[0], closeDigits[1], closeDigits[2]) } < /div> <
                div className = "close-details" >
                <
                div className = "close-patti-box" >
                <
                div className = "patti-label" > PATTI(3 अंक) < /div> <
                div className = "patti-digits" > { closePatti } < /div> <
                div style = {
                    { fontSize: "0.65rem", marginTop: "5px", color: "#888" } } >
                Digits: { closeDigits[0] }, { closeDigits[1] }, { closeDigits[2] } <
                /div> <
                /div> <
                div className = "close-single-box" >
                <
                div className = "patti-label" > SINGLE(अंतिम अंक) < /div> <
                div className = "single-digit-large" > { closeSingle } < /div> <
                div style = {
                    { fontSize: "0.65rem", marginTop: "5px", color: "#888" } } >
                Sum = { closeSum } <
                /div> <
                /div> <
                /div> <
                /div>

                { /* FULL SANGAM Result */ } <
                div className = "fullsangam-result" >
                <
                div className = "fullsangam-label" > 🔱FULL SANGAM < /div> <
                div className = "fullsangam-number" > { fullSangam } < /div> <
                div className = "fullsangam-desc" > { openPatti }(Open Patti) + { closePatti }(Close Patti) <
                /div>

                { /* Jodi from Full Sangam */ } <
                div className = "jodi-from-sangam" > 🎯इससे बनी JODI: < span > { jodiFromSangam } < /span> ({openSingle} + {closeSingle}) <
                /div> <
                /div> <
                /div>
            )
        }

        { /* Formula Box */ } <
        div className = "formula-box" >
        <
        h4 > 📖FORMULA(सूत्र) < /h4> <
        div className = "formula-text" > 🔱FULL SANGAM = OPEN PATTI + CLOSE PATTI <
        /div> <
        /div>

        { /* Statistics Box */ } <
        div className = "stats-box" >
        <
        h4 > 📊PATTI के प्रकार(Statistics) < /h4> <
        div className = "stats-grid" >
        <
        div className = "stat-item" >
        <
        div className = "stat-value" > 720 < /div> <
        div className = "stat-label" > Single Patti < /div> <
        /div> <
        div className = "stat-item" >
        <
        div className = "stat-value" > 270 < /div> <
        div className = "stat-label" > Double Patti < /div> <
        /div> <
        div className = "stat-item" >
        <
        div className = "stat-value" > 10 < /div> <
        div className = "stat-label" > Triple Patti < /div> <
        /div> <
        /div> <
        div style = {
            { fontSize: "0.65rem", marginTop: "10px", color: "#aaa", textAlign: "center" } } >
        कुल संभावित Full Sangam: 1000× 1000 = 10, 00, 000 <
        /div> <
        /div>

        { /* Examples Section */ } <
        div className = "examples-section" >
        <
        h4 > 📋FULL SANGAM उदाहरण(Click to Set) < /h4> <
        div className = "examples-grid" > {
            examples.map((example, idx) => ( <
                div key = { idx }
                className = "example-card"
                onClick = {
                    () => setExample(example.open, example.close) }
                style = {
                    { cursor: "pointer" } } >
                { example.label } <
                /div>
            ))
        } <
        /div> <
        div style = {
            { fontSize: "0.65rem", marginTop: "10px", color: "#aaa", textAlign: "center" } } >
        किसी भी उदाहरण पर क्लिक करें— वही Full Sangam सेट हो जाएगा <
        /div> <
        /div>

        <
        div className = "footer-message" > 📜FULL SANGAM नियम: Open Patti + Close Patti(दोनों तरफ 3 - 3 अंक) < br / >
        Full Sangam से Jodi भी बनती है: Open Single + Close Single = Jodi <
        /div> <
        /div> <
        /div>
    );
}

export default FullSangam;