import React from "react";

function TopBar() {
  return (
    <div className="d-flex justify-content-between align-items-center px-3 py-2 bg-dark">

      <button className="btn btn-purple">LOGIN</button>

      <div className="text-warning fw-bold fs-3">MX</div>

      <button className="btn btn-purple">REGISTER</button>

    </div>
  );
}

export default TopBar;