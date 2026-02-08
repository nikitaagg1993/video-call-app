import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import CallPage from './pages/CallPage';
import './styles/app.css';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" exact element={<HomePage />} />
                <Route path="/call" element={<CallPage />} />
            </Routes>
        </Router>
    );
};

export default App;