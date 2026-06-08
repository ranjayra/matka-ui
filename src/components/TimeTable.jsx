import React from "react";
import "./TimeTable.css";

function TimeTable() {

    const tableData = [
        { market: "TIME BAZAR", open: "01:10 pm", close: "02:10 pm" },
        { market: "TARA MUMBAI DAY", open: "01:45 pm", close: "03:10 pm" },
        { market: "SUPER MATKA", open: "05:10 pm", close: "07:10 pm" },
        { market: "TARA MUMBAI NIGHT", open: "08:45 pm", close: "10:45 pm" },
        { market: "MILAN DAY", open: "03:00 pm", close: "05:00 pm" },
        { market: "MILAN NIGHT", open: "09:05 pm", close: "11:05 pm" },
        { market: "RAJDHANI DAY", open: "03:10 pm", close: "05:10 pm" },
        { market: "RAJDHANI NIGHT", open: "09:35 pm", close: "11:50 pm" },
        { market: "TIME NIGHT", open: "08:10 pm", close: "10:10 pm" },
        { market: "KALYAN NIGHT", open: "09:40 pm", close: "11:40 pm" },
        { market: "KALYAN", open: "03:45 pm", close: "05:45 pm" },
        { market: "MAIN MUMBAI DAY", open: "03:40 pm", close: "05:40 pm" },
        { market: "NAVRATNA DAY", open: "01:20 pm", close: "02:20 pm" },
        { market: "NAVRATNA NIGHT", open: "10:10 pm", close: "11:10 pm" },
        { market: "MADHURI  DAY", open: "-1:30 pm", close: "02:30 pm" },
        { market: "MADHURI  NIGHT", open: "07:00 pm", close: "08:00 pm" },
         { market: "MAIN BAZZAR", open: "09:55pm", close: "11:59 pm" },
          { market: "MAIN MORNING", open: "10:40AM", close: "11:40AM" },
           { market: "MAIN MORNING", open: "10:40AM", close: "12:40PM" },
           { market: "SHIRIDEVI NIGHT", open: "7:20AM", close: "08:20PM" },
           { market: "SUPREME DAY", open: "3:35PM", close: "05:35PM" },
            { market: "SUPREME NIGHT", open: "8:45PM", close: "10:45PM" },
             { market: "TIMEBAZAR MORNING", open: "11:20AM", close: "12:20PM" },
             { market: "MADHUR NIGHT", open: "08:30AM", close: "10:30PM" },
              { market: "MAIN SRIDEVI DAY", open: "02:10AM", close: "04:10PM" },
         
    ];

    return (
        <div className="timetable-container">

            {/* TITLE */}

            <div className="table-title">
                Online Matka Time Table
            </div>

            {/* TABLE */}

            <table className="matka-table">

                <thead>

                    <tr>
                        <th>Market</th>
                        <th>Open</th>
                        <th>Close</th>
                    </tr>

                </thead>

                <tbody>

                    {tableData.map((item, index) => (

                        <tr key={index}>

                            <td>{item.market}</td>

                            <td>{item.open}</td>

                            <td>{item.close}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default TimeTable;