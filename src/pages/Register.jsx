import React from "react";

function Register({ onClose, setIsLoggedIn }) {

    const handleSubmit = (e) => {
        e.preventDefault();

        setIsLoggedIn(true);

        onClose();
    };

    return (
        <div className="register-container">

            <div className="register-box">

                <h2 className="title">
                    Register
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Name"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Register;