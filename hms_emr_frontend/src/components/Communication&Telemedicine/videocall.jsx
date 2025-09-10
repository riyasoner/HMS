import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AgoraRTC from "agora-rtc-sdk-ng";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
// import "./VideoCall.css";

const VideoCall = ({ appointment }) => {
  const { post } = useApi();
  const location = useLocation();
  const navigate = useNavigate();

//   const { appointment } = location.state || {};
  const doctorId = appointment?.doctorId;
  const patientId = appointment?.patientId;

  const appId = import.meta.env.VITE_AGORA_APP_ID;

  // Refs for Agora objects
  const clientRef = useRef(null);
  const localAudioTrackRef = useRef(null);
  const localVideoTrackRef = useRef(null);
  const remoteAudioTrackRef = useRef(null);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  const [channelName, setChannelName] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [remoteTrack, setRemoteTrack] = useState(null);
  const [isLocalFullScreen, setIsLocalFullScreen] = useState(false);

  const toggleFullScreen = () => {
    setIsLocalFullScreen((prev) => !prev);
  };

  const cleanupCall = async () => {
    try {
      localAudioTrackRef.current?.stop();
      localAudioTrackRef.current?.close();

      localVideoTrackRef.current?.stop();
      localVideoTrackRef.current?.close();

      remoteAudioTrackRef.current?.stop();
      remoteAudioTrackRef.current?.close?.();

      if (clientRef.current) {
        await clientRef.current.leave();
      }

      setRemoteTrack(null);
      setIsConnected(false);
    } catch (err) {
      console.error("Cleanup failed:", err);
    }
  };

  const handleLeave = async () => {
    try {
      await post(endpoints.declineCall, { channelName });
      await cleanupCall();
      navigate("/telemedicineRequest");
    } catch (error) {
      console.error("Error during leave:", error);
    }
  };

  useEffect(() => {
    if (!doctorId || !patientId) {
      console.error("Missing doctorId or patientId");
      navigate("/");
      return;
    }

    const initAgora = async () => {
      try {
        const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
        clientRef.current = client;

        const response = await post(endpoints.videoToken, { doctorId, patientId });
        const token = response?.token;
        const serverChannelName = response?.channelName;
        if (!token || !serverChannelName) {
          console.error("Invalid token/channel name");
          return;
        }

        setChannelName(serverChannelName);
        await client.join(appId, serverChannelName, token, null);
        setIsConnected(true);

        const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
        const videoTrack = await AgoraRTC.createCameraVideoTrack();

        localAudioTrackRef.current = audioTrack;
        localVideoTrackRef.current = videoTrack;

        await client.publish([audioTrack, videoTrack]);

        if (localVideoRef.current) {
          videoTrack.play(localVideoRef.current);
        }

        client.on("user-published", async (user, mediaType) => {
          await client.subscribe(user, mediaType);
          if (mediaType === "video") {
            setRemoteTrack(user.videoTrack);
            user.videoTrack.play(remoteVideoRef.current);
          } else if (mediaType === "audio") {
            remoteAudioTrackRef.current = user.audioTrack;
            user.audioTrack.play();
          }
        });

        client.on("user-unpublished", (user, mediaType) => {
          if (mediaType === "video") {
            setRemoteTrack(null);
          } else if (mediaType === "audio") {
            remoteAudioTrackRef.current?.stop();
            remoteAudioTrackRef.current = null;
          }
        });

        // Optional: Detect when remote user leaves
        client.on("user-left", async () => {
          alert("The patient  has left the call.");
          await handleLeave();
        });

      } catch (error) {
        console.error("Agora Init Error:", error);
      }
    };

    initAgora();

    return () => {
      cleanupCall();
    };
  }, [doctorId, patientId]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      cleanupCall();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <div className="video-call-container">
      <div className="video-area">
        <div
          ref={isLocalFullScreen ? localVideoRef : remoteVideoRef}
          className={`main-video ${isLocalFullScreen ? "local" : "remote"}`}
        />
        <span className={`label ${isLocalFullScreen ? "local" : "doctor-label"}`}>
          {isLocalFullScreen ? "You" : "Patient"}
        </span>

        <div className="floating-video-wrapper" onClick={toggleFullScreen}>
          <div
            ref={isLocalFullScreen ? remoteVideoRef : localVideoRef}
            className="floating-video"
          />
          <span className="label">
            {isLocalFullScreen ? "Patient" : "You"}
          </span>
        </div>
      </div>

      <div className="button-wrapper">
        <button onClick={handleLeave} className="leave-btn">
          End Call
        </button>
      </div>
    </div>
  );
};

export default VideoCall;
