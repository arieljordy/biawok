export async function getUserMedia() {
  return navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });
}

export async function getAvailableDevices() {
  const devices = await navigator.mediaDevices.enumerateDevices();
  
  return {
    hasVideo: devices.some(d => d.kind === "videoinput"),
    hasAudio: devices.some(d => d.kind === "audioinput"),
    videoDevices: devices.filter(d => d.kind === "videoinput"),
    audioDevices: devices.filter(d => d.kind === "audioinput"),
  };
}

export async function checkAndGetUserMedia() {
  const { hasVideo, hasAudio } = await getAvailableDevices();
  
  const errors = [];
  if (!hasVideo) errors.push("caméra");
  if (!hasAudio) errors.push("microphone");
  
  if (errors.length > 0) {
    const error = new Error(`Périphérique(s) manquant(s): ${errors.join(", ")}`);
    error.name = "NotFoundError";
    throw error;
  }
  
  return getUserMedia();
}

export function stopStream(stream) {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
}

export function getErrorMessage(error) {
  switch (error.name) {
    case "NotAllowedError":
      return "Permission refusée. Veuillez autoriser l'accès à la caméra et au microphone.";
    case "NotFoundError":
      return "Aucun périphérique trouvé. Vérifiez votre caméra et microphone.";
    case "NotReadableError":
      return "Périque en cours d'utilisation par une autre application.";
    case "OverconstrainedError":
      return "Les contraintes demandées ne sont pas supportées.";
    case "TypeError":
      return "Contraintes invalides.";
    default:
      return error.message || "Erreur lors de l'accès aux périphériques";
  }
}