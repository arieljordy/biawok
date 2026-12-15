import React from "react";
import {
  MdSubtitles,
  MdSubtitlesOff,
  MdVolumeUp,
  MdVolumeOff,
} from "react-icons/md";
import { IoMdClose } from "react-icons/io";

export default function VideoFooter({
  onEndCall,
  onToggleSubtitles,
  subtitlesEnabled,
  onToggleAudio,
  audioEnabled,
}) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
        backgroundColor: "transparent",
      }}
    >
      <button
        onClick={onToggleAudio}
        style={{
          backgroundColor: audioEnabled ? "#0256cd" : "#555",
          border: "none",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        {audioEnabled ? (
          <MdVolumeUp size={24} color="white" />
        ) : (
          <MdVolumeOff size={24} color="white" />
        )}
      </button>

      <button
        onClick={onEndCall}
        style={{
          backgroundColor: "#dc3545",
          border: "none",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <IoMdClose size={24} color="white" />
      </button>

      <button
        onClick={onToggleSubtitles}
        style={{
          backgroundColor: subtitlesEnabled ? "#0256cd" : "#555",
          border: "none",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        {subtitlesEnabled ? (
          <MdSubtitles size={24} color="white" />
        ) : (
          <MdSubtitlesOff size={24} color="white" />
        )}
      </button>
    </div>
  );
}
