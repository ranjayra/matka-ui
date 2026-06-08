import React from "react";
import "./GameCards.css";

function GameCards() {

    const games = [
        {
            open: "10:40 am",
            close: "11:40 am",
            name: "MILAN MORNING",
            result: "146 1* ***"
        },
        {
            open: "11:20 am",
            close: "12:20 pm",
            name: "TIME BAZAR MORNING",
            result: "*** ** ***"
        },
        {
            open: "11:40 am",
            close: "12:40 pm",
            name: "SRIDEVI",
            result: "*** ** ***"
        },
        {
            open: "12:00 pm",
            close: "01:00 pm",
            name: "MADHURI DAY",
            result: "*** ** ***"
        },
        {
            open: "01:10 pm",
            close: "02:10 pm",
            name: "TIME BAZAR",
            result: "*** ** ***"
        },
        {
            open: "01:20 pm",
            close: "02:20 pm",
            name: "NAVRATNA DAY",
            result: "*** ** ***"
        },
        {
            open: "01:30 pm",
            close: "02:30 pm",
            name: "MADHUR DAY",
            result: "*** ** ***"
        },
        {
            open: "01:45 pm",
            close: "03:10 pm",
            name: "TARA MUMBAI DAY",
            result: "*** ** ***"
        },
        {
            open: "03:00 pm",
            close: "05:00 pm",
            name: "MILAN DAY",
            result: "*** ** ***"
        },
        {
            open: "03:10 pm",
            close: "05:10 pm",
            name: "RAJDHANI DAY",
            result: "*** ** ***"
        },
        {
            open: "03:35 pm",
            close: "05:35 pm",
            name: "SUPREME DAY",
            result: "*** ** ***"
        },
        {
            open: "03:40 pm",
            close: "05:40 pm",
            name: "MAIN MUMBAI DAY",
            result: "*** ** ***"
        },
        {
            open: "03:45 pm",
            close: "05:45 pm",
            name: "KALYAN",
            result: "*** ** ***"
        },
        {
            open: "05:10 pm",
            close: "07:10 pm",
            name: "SUPER MATKA",
            result: "*** ** ***"
        },
        {
            open: "07:00 pm",
            close: "08:00 pm",
            name: "MADHURI NIGHT",
            result: "*** ** ***"
        },
        {
            open: "07:20 pm",
            close: "08:20 pm",
            name: "SRIDEVI NIGHT",
            result: "*** ** ***"
        },
        {
            open: "08:10 pm",
            close: "10:10 pm",
            name: "TIME NIGHT",
            result: "*** ** ***"
        },
        {
            open: "08:30 pm",
            close: "10:30 pm",
            name: "MADHUR NIGHT",
            result: "*** ** ***"
        },
        {
            open: "08:45 pm",
            close: "10:45 pm",
            name: "SUPREME NIGHT",
            result: "*** ** ***"
        },
        {
            open: "09:05 pm",
            close: "11:05 pm",
            name: "MILAN NIGHT",
            result: "*** ** ***"
        },
        {
            open: "09:35 pm",
            close: "11:50 pm",
            name: "RAJDHANI NIGHT",
            result: "*** ** ***"
        },
        {
            open: "09:40 pm",
            close: "11:40 pm",
            name: "KALYAN NIGHT",
            result: "*** ** ***"
        },
        {
            open: "09:55 pm",
            close: "11:59 pm",
            name: "MAIN BAZAR",
            result: "*** ** ***"
        },
        {
            open: "10:10 pm",
            close: "11:10 pm",
            name: "NAVRATNA NIGHT",
            result: "*** ** ***"
        }
    ];

    return (
        <div className="gamecards-container">

            {games.map((game, index) => (

                <div className="game-card" key={index}>

                    {/* TIME ROW */}

                    <div className="time-row">

                        <div className="open-time">
                            🟢 {game.open}
                        </div>

                        <div className="close-time">
                            🔴 {game.close}
                        </div>

                    </div>

                    {/* CENTER CONTENT */}

                    <div className="game-center">

                        <h2>{game.name}</h2>

                        <h3>{game.result}</h3>

                    </div>

                    {/* BUTTON ROW */}

                    <div className="btn-row">

                        <button className="jodi-btn">
                            Jodi 📊
                        </button>

                        <button className="panel-btn">
                            Panel 📊
                        </button>

                    </div>

                </div>

            ))}

        </div>
    );
}

export default GameCards;