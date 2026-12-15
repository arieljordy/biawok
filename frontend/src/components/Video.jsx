import React, { useEffect, useState, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import {
  getDevice,
  getRtpCapabilitiesFromServer,
  loadDevice,
  createSendTransport,
  createRecvTransport,
} from "../services/mediasoup-client";

export default function Video({ stream }) {
  const initRef = useRef(false);
  const isLocal = true;
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    async function initMediasoup() {
      try {
        if (!getDevice()) {
          const rtpCapabilities = await getRtpCapabilitiesFromServer();
          await loadDevice(rtpCapabilities);
        }

        const sendTransport = await createSendTransport();
        const rcvTransport = await createRecvTransport();
        console.log({ sendTransport, rcvTransport });
      } catch (err) {
        console.error("[Mediasoup] Error:", err);
        setError(err.message);
      }
    }

    initMediasoup();
  }, []);

  return (
    <>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {stream && (
        <video
          ref={(ref) => {
            if (ref && ref.srcObject !== stream) {
              ref.srcObject = stream;
            }
          }}
          autoPlay
          muted={isLocal}
          playsInline
          style={{
            margin: "auto",
            cursor: "pointer",
            transform: isLocal ? "scaleX(-1)" : "none",
            objectFit: "cover",
            width: isMobile ? "100%" : "70%",
            height: "90vh",
            borderRadius: "10px",
          }}
        />
      )}
    </>
  );
}
