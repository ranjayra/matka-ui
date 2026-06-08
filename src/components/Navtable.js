import React from "react";
import "./Navtable.css";

const NAV_TABS = [
    "HOME",
    "SINGLE",
    "JODI",
    "SINGLE PATTI",
    "DOUBLE PATTI",
    "TRIPPLE PATTI",
    "HALF SANGAM",
    "FULL SANGAM",
];

// Short display names for buttons
const TAB_LABELS = {
    HOME: { label: "Home", icon: "🏠" },
    SINGLE: { label: "Single", icon: "1️⃣" },
    JODI: { label: "Jodi", icon: "2️⃣" },
    "SINGLE PATTI": { label: "S.Patti", icon: "🎯" },
    "DOUBLE PATTI": { label: "D.Patti", icon: "🎲" },
    "TRIPPLE PATTI": { label: "T.Patti", icon: "🎰" },
    "HALF SANGAM": { label: "H.Sangam", icon: "⚡" },
    "FULL SANGAM": { label: "F.Sangam", icon: "💥" },
};

function Navtable({ activeTab, onTabPress }) {
    return ( <
        div className = "navtable-container" >

        <
        div className = "navtable-scroll" >

        {
            NAV_TABS.map((tab) => {
                const isActive = activeTab === tab;
                const info = TAB_LABELS[tab];

                return ( <
                    button key = { tab }
                    className = { `nav-btn ${isActive ? "active" : ""}` }
                    onClick = {
                        () => onTabPress && onTabPress(tab) } >
                    <
                    span className = "nav-icon" > { info.icon } < /span>

                    <
                    span className = "nav-label" > { info.label } <
                    /span> <
                    /button>
                );
            })
        }

        <
        /div>

        <
        /div>
    );
}

export default Navtable;