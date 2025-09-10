import React, { useState } from "react";
import VideoCall from "./VideoCall";

const PatientVideoCall = () => {
    const [channelName, setChannelName] = useState("");
    const [patientId, setPatientID] = useState(41);
    const [doctorId, setDoctorId] = useState(40);
    const [startCall, setStartCall] = useState(false);  // ✅ Control when to start the call

    const handleStartCall = () => {
        if (channelName) {
            setStartCall(true);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Patient Video Calling</h1>

            <div>
                <label>Channel Name: </label>
                <input
                    type="text"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    placeholder="Enter channel name"
                    style={{ margin: "10px", padding: "8px", fontSize: "14px" }}
                />

                <button 
                    onClick={handleStartCall} 
                    disabled={!channelName}
                    style={{
                        margin: "10px", 
                        padding: "10px 20px", 
                        backgroundColor: "#4CAF50", 
                        color: "white", 
                        border: "none", 
                        cursor: "pointer"
                    }}
                >
                    Join Call
                </button>

                {startCall && (
                    <VideoCall 
                        doctorId={doctorId}
                        patientId={patientId}
                        channelName={channelName}
                        onLeave={() => setStartCall(false)}  // ✅ Reset state when leaving
                    />
                )}
            </div>
        </div>
    );
};

export default PatientVideoCall;
