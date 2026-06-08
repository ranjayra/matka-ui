import React from "react";

function Login({ onClose, setIsLoggedIn }) {

    const handleSubmit = (e) => {
        e.preventDefault();

        setIsLoggedIn(true);

        onClose();
    };

    return (
        <div className="login-container">

            <div className="login-box">

                <h2 className="title">
                    Login
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Username"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;