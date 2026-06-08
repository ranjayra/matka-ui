import React, { useRef, useState } from 'react';
import './LiveCamera.css';

function LiveCamera() {
    const videoRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [capturedNumber, setCapturedNumber] = useState(null);
    const [isCameraOn, setIsCameraOn] = useState(false);

    const startCamera = async() => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(mediaStream);
            setIsCameraOn(true);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Camera error:", err);
            alert("Camera access denied or not available");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
            setIsCameraOn(false);
        }
    };

    const drawRandomNumber = () => {
        const randomNum = Math.floor(Math.random() * 10);
        setCapturedNumber(randomNum);
    };

    return ( <
        div className = "livecamera-container" >
        <
        div className = "livecamera-card" >
        <
        h1 > 📷LIVE CAMERA DRAW < /h1> <
        div className = "subtitle" > Live Number Drawing Simulation(Demo Only) < /div>

        <
        div className = "warning-badge" > ⚠️Educational Purpose Only | No Real Gambling <
        /div>

        <
        div className = "camera-controls" > {!isCameraOn ? ( <
                button className = "cam-btn start-btn"
                onClick = { startCamera } > 📷START CAMERA <
                /button>
            ) : ( <
                button className = "cam-btn stop-btn"
                onClick = { stopCamera } > 🛑STOP CAMERA <
                /button>
            )
        } <
        /div>

        <
        div className = "video-container" >
        <
        video ref = { videoRef }
        autoPlay playsInline className = "camera-video" /
        > {!isCameraOn && ( <
                div className = "camera-placeholder" > 📷Camera is off < br / >
                Click "Start Camera"
                to begin <
                /div>
            )
        } <
        /div>

        {
            isCameraOn && ( <
                button className = "draw-btn"
                onClick = { drawRandomNumber } > 🎲DRAW NUMBER <
                /button>
            )
        }

        {
            capturedNumber !== null && ( <
                div className = "result-box" >
                <
                div className = "result-label" > 🎯DRAWN NUMBER < /div> <
                div className = "result-number" > { capturedNumber } < /div> <
                /div>
            )
        }

        <
        div className = "footer-message" > 📜This is a simulation
        for educational purposes only. < br / >
        No real gambling or real money involved. <
        /div> <
        /div> <
        /div>
    );
}

export default LiveCamera;