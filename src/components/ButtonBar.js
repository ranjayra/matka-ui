import React from "react";
import "./ButtonBar.css";

function ButtonBar() {

    const handlePlay = () => {
        alert("Play Online Clicked");
    };

    return ( <
        div className = "button-bar" >

        <
        button onClick = { handlePlay } >
        Play Online <
        /button>

        <
        div className = "phone-number" >
        97786757667 <
        /div>

        <
        /div>
    );
}

export default ButtonBar;