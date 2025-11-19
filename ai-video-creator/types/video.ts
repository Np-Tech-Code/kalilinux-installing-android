export interface Scene {
  id: string;
  type: "text" | "image" | "video";
  duration: number;
  content?: string;
  background: string;
  textColor?: string;
  fontSize?: number;
  animation?: "fadeIn" | "slideIn" | "zoomIn";
  imageUrl?: string;
  videoUrl?: string;
}

export interface VideoProject {
  id: string;
  name: string;
  scenes: Scene[];
  createdAt: Date;
  updatedAt: Date;
}
