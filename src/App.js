import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import LiveCamera from "./pages/LiveCamera";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Single from "./pages/Single";
import Jodi from "./pages/Jodi";
import SinglePatti from "./pages/SinglePatti";
import DoublePatti from "./pages/DoublePatti";
import TriplePatti from "./pages/TriplePatti";
import HalfSangam from "./pages/HalfSangam";
import FullSangam from "./pages/FullSangam";

// Components
import Footer from "./components/Footer";
import HowToPlay from "./components/HowToPlay";
import AboutMatka from "./components/AboutMatka";
import TimeTable from "./components/TimeTable";
import Navbar from "./components/Navbar";
import ButtonBar from "./components/ButtonBar";
import Hero from "./components/Hero";
import FloatingButtons from "./components/FloatingButtons";
import GameCards from "./components/GameCards";
import GameFeatures from "./components/GameFeatures";
import ResultsSection from "./components/ResultsSection";

import "./App.css";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);

    const handleLogin = () => {
        setShowLogin(true);
        setShowRegister(false);
    };

    const handleRegister = () => {
        setShowRegister(true);
        setShowLogin(false);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    return ( <
        BrowserRouter >
        <
        Navbar isLoggedIn = { isLoggedIn }
        onLoginClick = { handleLogin }
        onRegisterClick = { handleRegister }
        onLogout = { handleLogout }
        />

        { /* LOGIN MODAL */ } {
            showLogin && ( <
                div className = "modal" >
                <
                div className = "modal-content" >
                <
                span className = "close"
                onClick = {
                    () => setShowLogin(false) } > & times; < /span> <
                Login setIsLoggedIn = { setIsLoggedIn }
                onClose = {
                    () => setShowLogin(false) }
                /> <
                /div> <
                /div>
            )
        }

        { /* REGISTER MODAL */ } {
            showRegister && ( <
                div className = "modal" >
                <
                div className = "modal-content" >
                <
                span className = "close"
                onClick = {
                    () => setShowRegister(false) } > & times; < /span> <
                Register setIsLoggedIn = { setIsLoggedIn }
                onClose = {
                    () => setShowRegister(false) }
                /> <
                /div> <
                /div>
            )
        }

        <
        Routes > { /* ✅ HOME PAGE - WITHOUT CAMERA */ } <
        Route path = "/"
        element = { <
            > { /* ❌ यहाँ से LiveCamera हटा दिया गया है */ } <
            Hero / >
            <
            ButtonBar / >
            <
            GameFeatures / >
            <
            ResultsSection / >
            <
            GameCards / >
            <
            TimeTable / >
            <
            AboutMatka / >
            <
            HowToPlay / >
            <
            Footer / >
            <
            FloatingButtons / >
            <
            />
        }
        />

        { /* ✅ LIVE CAMERA PAGE - अलग से route */ } <
        Route path = "/live"
        element = { < LiveCamera / > }
        />

        { /* OTHER PAGES */ } <
        Route path = "/single"
        element = { < Single / > }
        /> <
        Route path = "/jodi"
        element = { < Jodi / > }
        /> <
        Route path = "/single-patti"
        element = { < SinglePatti / > }
        /> <
        Route path = "/double-patti"
        element = { < DoublePatti / > }
        /> <
        Route path = "/triple-patti"
        element = { < TriplePatti / > }
        /> <
        Route path = "/half-sangam"
        element = { < HalfSangam / > }
        /> <
        Route path = "/full-sangam"
        element = { < FullSangam / > }
        /> <
        /Routes> <
        /BrowserRouter>
    );
}

export default App;