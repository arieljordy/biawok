import React from "react";
import Spinner from "./Spinner/Spinner";
import { checkAndGetUserMedia, getErrorMessage } from "../services/webrtc";
import {
  getRtpCapabilitiesFromServer,
  loadDevice,
} from "../services/mediasoup-client";

export default function ButtonStart({ onStreamReady }) {
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const handleStart = async () => {
    setError(null);
    setLoading(true);

    try {
      const stream = await checkAndGetUserMedia();
      const rtpCapabilities = await getRtpCapabilitiesFromServer();
      await loadDevice(rtpCapabilities);
      onStreamReady(stream);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading ? (
        <Spinner />
      ) : (
        <>
          <div
            className="animate__animated animate__pulse animate__infinite"
            onClick={loading ? undefined : handleStart}
            style={{
              padding: "15px",
              backgroundColor: loading ? "#ccc" : "#0256cd",
              color: "#f8f8f8",
              border: "0 none transparent",
              fontWeight: "bolder",
              borderRadius: "25px",
              textAlign: "center",
              margin: "auto",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            Démarrer la traduction
          </div>
          {error && (
            <p style={{ color: "red", textAlign: "center", marginTop: "10px" }}>
              {error}
            </p>
          )}
        </>
      )}
    </div>
  );
}
