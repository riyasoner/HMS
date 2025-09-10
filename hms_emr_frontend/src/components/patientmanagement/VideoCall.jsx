import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AgoraRTC from "agora-rtc-sdk-ng";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const PatientVideoCall = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { post, patch } = useApi();
  const { channelName, token,  id } = location.state || {};

  const [isLocalFullScreen, setIsLocalFullScreen] = useState(false);

  const clientRef = useRef(null);
  const localAudioTrackRef = useRef(null);
  const localVideoTrackRef = useRef(null);
  const remoteAudioTrackRef = useRef(null);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  const appId = import.meta.env.VITE_AGORA_APP_ID;

  const toggleFullScreen = () => {
    setIsLocalFullScreen((prev) => !prev);
  };

  useEffect(() => {
    if (!channelName || !token) {
      console.error("Missing channelName or token!");
      navigate("/notification");
      return;
    }

    const initAgora = async () => {
      try {
        const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
        clientRef.current = client;

        client.on("user-published", async (user, mediaType) => {
          await client.subscribe(user, mediaType);

          if (mediaType === "video" && user.videoTrack && remoteVideoRef.current) {
            remoteVideoRef.current.innerHTML = "";
            user.videoTrack.play(remoteVideoRef.current);
          }

          if (mediaType === "audio" && user.audioTrack) {
            remoteAudioTrackRef.current = user.audioTrack;
            user.audioTrack.play();
          }
        });

        client.on("user-unpublished", (user, mediaType) => {
          if (mediaType === "video" && remoteVideoRef.current) {
            remoteVideoRef.current.innerHTML = "";
          }

          if (mediaType === "audio" && remoteAudioTrackRef.current) {
            remoteAudioTrackRef.current.stop();
            remoteAudioTrackRef.current = null;
          }
        });

        await client.join(appId, channelName, token, null);

        const micTrack = await AgoraRTC.createMicrophoneAudioTrack();
        const camTrack = await AgoraRTC.createCameraVideoTrack();

        localAudioTrackRef.current = micTrack;
        localVideoTrackRef.current = camTrack;

        await client.publish([micTrack, camTrack]);

        if (localVideoRef.current) {
          localVideoRef.current.innerHTML = "";
          camTrack.play(localVideoRef.current);
        }

        setTimeout(() => {
          client.remoteUsers.forEach(async (user) => {
            await client.subscribe(user, "video");
            if (user.videoTrack && remoteVideoRef.current) {
              remoteVideoRef.current.innerHTML = "";
              user.videoTrack.play(remoteVideoRef.current);
            }
          });
        }, 2000);
      } catch (error) {
        console.error("Agora Error:", error);
      }
    };

    initAgora();

    return () => {
      cleanUp();
    };
  }, [channelName, token]);

  const cleanUp = async () => {
    try {
      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
      }

      if (localVideoTrackRef.current) {
        localVideoTrackRef.current.stop();
        localVideoTrackRef.current.close();
        localVideoTrackRef.current = null;
      }

      if (remoteAudioTrackRef.current) {
        remoteAudioTrackRef.current.stop();
        remoteAudioTrackRef.current = null;
      }

      if (remoteVideoRef.current) remoteVideoRef.current.innerHTML = "";
      if (localVideoRef.current) localVideoRef.current.innerHTML = "";

      if (clientRef.current) {
        await clientRef.current.leave();
        clientRef.current.removeAllListeners();
        clientRef.current = null;
      }
    } catch (err) {
      console.error("Error during cleanup:", err);
    }
  };

  const handleLeave = async () => {
    try {
      await cleanUp();
      await post(endpoints.declineCall, { channelName });
      await patch(endpoints.markNotificationsAsRead, { id });
      navigate("/notification");
    } catch (error) {
      console.error("Error during leave and decline process:", error);
    }
  };

  return (
    <div className="video-call-container">
      <div className="video-area">
        <div
          ref={isLocalFullScreen ? localVideoRef : remoteVideoRef}
          className={`main-video ${isLocalFullScreen ? "local" : "remote"}`}
        />
        <span className={`label ${isLocalFullScreen ? "local" : "doctor-label"}`}>
          {isLocalFullScreen ? "You" : "Doctor"}
        </span>

        <div className="floating-video-wrapper" onClick={toggleFullScreen}>
          <div
            ref={isLocalFullScreen ? remoteVideoRef : localVideoRef}
            className="floating-video"
          />
          <span className="label">
            {isLocalFullScreen ? "Doctor" : "You"}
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

export default PatientVideoCall;
