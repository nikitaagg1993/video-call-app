import React, { useEffect, useRef } from 'react';

const VideoCall = () => {
    const localVideoRef = useRef(null);
    const remoteVideoRef = useRef(null);
    let localStream;
    let remoteStream;
    let peerConnection;

    const configuration = {
        iceServers: [
            {
                urls: 'stun:stun.l.google.com:19302'
            }
        ]
    };

    useEffect(() => {
        const startVideoCall = async () => {
            localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            localVideoRef.current.srcObject = localStream;

            peerConnection = new RTCPeerConnection(configuration);
            localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

            peerConnection.onicecandidate = event => {
                if (event.candidate) {
                    // Send the candidate to the remote peer
                }
            };

            peerConnection.ontrack = event => {
                remoteStream = new MediaStream();
                remoteStream.addTrack(event.track);
                remoteVideoRef.current.srcObject = remoteStream;
            };
        };

        startVideoCall();

        return () => {
            if (localStream) {
                localStream.getTracks().forEach(track => track.stop());
            }
            if (peerConnection) {
                peerConnection.close();
            }
        };
    }, []);

    return (
        <div>
            <h2>Video Call</h2>
            <video ref={localVideoRef} autoPlay muted />
            <video ref={remoteVideoRef} autoPlay />
        </div>
    );
};

export default VideoCall;