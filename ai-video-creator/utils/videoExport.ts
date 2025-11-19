import { Scene } from "@/types/video";

export async function exportVideo(scenes: Scene[], onProgress?: (progress: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = 1920;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  const stream = canvas.captureStream(30);
  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: "video/webm;codecs=vp9",
    videoBitsPerSecond: 5000000,
  });

  const chunks: Blob[] = [];

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  return new Promise<Blob>((resolve, reject) => {
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      resolve(blob);
    };

    mediaRecorder.onerror = (e) => {
      reject(e);
    };

    mediaRecorder.start();

    let currentSceneIndex = 0;
    let sceneStartTime = Date.now();

    const renderFrame = () => {
      if (currentSceneIndex >= scenes.length) {
        mediaRecorder.stop();
        return;
      }

      const scene = scenes[currentSceneIndex];
      const elapsed = (Date.now() - sceneStartTime) / 1000;

      if (elapsed >= scene.duration) {
        currentSceneIndex++;
        sceneStartTime = Date.now();
        if (onProgress) {
          onProgress((currentSceneIndex / scenes.length) * 100);
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (scene.background.startsWith("linear-gradient")) {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        const colors = scene.background.match(/#[0-9a-fA-F]{6}/g) || ["#667eea", "#764ba2"];
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(1, colors[1] || colors[0]);
        ctx.fillStyle = gradient;
      } else {
        ctx.fillStyle = scene.background;
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (scene.type === "text" && scene.content) {
        ctx.fillStyle = scene.textColor || "#ffffff";
        ctx.font = `bold ${scene.fontSize || 48}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const lines = scene.content.split("\n");
        const lineHeight = (scene.fontSize || 48) * 1.2;
        const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;

        lines.forEach((line, index) => {
          ctx.fillText(line, canvas.width / 2, startY + index * lineHeight);
        });
      }

      if (currentSceneIndex < scenes.length) {
        requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
  });
}

export function downloadVideo(blob: Blob, filename: string = "ai-video.webm") {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
