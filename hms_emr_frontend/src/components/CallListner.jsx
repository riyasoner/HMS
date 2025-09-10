import React, { useEffect, useState, useRef } from "react";
import { createSocket } from "./socket"; // function not object
import IncomingCallPopup from "./IncomingCallPopup";
import ringtoneSound from "../assets/ringtone.wav"; 
import { useNavigate } from "react-router-dom";

const CallListener = () => {
  const [callData, setCallData] = useState(null);
  const ringtoneRef = useRef(null);
  const [socket, setSocket] = useState(null);  // State to store socket

  const navigate = useNavigate();

  useEffect(() => {
    // Create a new socket instance and set it to the state
    const newSocket = createSocket(); 
    setSocket(newSocket);

    // Set up socket listener for incoming call
    newSocket.on("incomingCall", (data) => {
      setCallData(data);
      if (ringtoneRef.current) {
        ringtoneRef.current.play().catch((err) => {
          console.error("Ringtone play error:", err);
        });
      }
    });

    // Cleanup on unmount (disconnect the socket)
    return () => {
      newSocket.off("incomingCall");
      newSocket.disconnect();
    };
  }, []);  // Empty dependency array to run effect only once

  const stopRingtone = () => {
    if (ringtoneRef.current) {
      ringtoneRef.current.pause();
      ringtoneRef.current.currentTime = 0;
    }
  };

  const handleAccept = () => {
    if (socket) {
      socket.emit("callAccepted", { callerId: callData?.callerId });
      stopRingtone();
      setCallData(null);

      const { channelName, token } = callData;
      navigate("/patientvideoCall", {
        state: { channelName, token },
      });
    }
  };

  const handleReject = () => {
    if (socket) {
      socket.emit("callRejected", { callerId: callData?.callerId });
      stopRingtone();
      setCallData(null);
    }
  };

  return (
    <>
      <audio ref={ringtoneRef} src={ringtoneSound} loop />

      {callData && (
        <IncomingCallPopup
          caller={callData.callerName}
          onAccept={handleAccept}
          onReject={handleReject}
        />
      )}
    </>
  );
};

export default CallListener;
