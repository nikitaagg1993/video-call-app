import React from 'react';
import VideoCall from '../components/VideoCall';
import ChatBox from '../components/ChatBox';

const CallPage = () => {
    return (
        <div className="call-page">
            <h1>Video Call</h1>
            <VideoCall />
            <ChatBox />
        </div>
    );
};

export default CallPage;