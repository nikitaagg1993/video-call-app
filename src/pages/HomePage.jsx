import React from 'react';
import { Link } from 'react-router';
import '../styles/app.css';

const HomePage = () => {
    return (
        <div className="home-page">
            <h1>Welcome to Video Call App</h1>
            <p>Join or start a video call with your friends and family.</p>
            <div className="button-container">
                <Link to="/call" className="start-call-button">Start a Call</Link>
                <Link to="/join" className="join-call-button">Join a Call</Link>
            </div>
        </div>
    );
};

export default HomePage;