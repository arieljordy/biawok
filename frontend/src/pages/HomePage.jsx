import React from "react";
import ButtonStart from "../components/ButtonStart";
import Video from "../components/Video";
import VideoFooter from "../components/VideoFooter";

export default function HomePage() {
  const [stream, setStream] = React.useState(null);
  const [subtitlesEnabled, setSubtitlesEnabled] = React.useState(false);
  const [audioEnabled, setAudioEnabled] = React.useState(false);

  const handleEndCall = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setStream(null);
    setSubtitlesEnabled(false);
    setAudioEnabled(true);
  };

  const handleToggleSubtitles = () => {
    setSubtitlesEnabled((prev) => !prev);
  };

  const handleToggleAudio = () => {
    setAudioEnabled((prev) => !prev);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      {!stream ? (
        <ButtonStart onStreamReady={setStream} />
      ) : (
        <>
          <Video stream={stream} />
          <VideoFooter
            onEndCall={handleEndCall}
            onToggleSubtitles={handleToggleSubtitles}
            subtitlesEnabled={subtitlesEnabled}
            onToggleAudio={handleToggleAudio}
            audioEnabled={audioEnabled}
          />
        </>
      )}
    </div>
  );
}
