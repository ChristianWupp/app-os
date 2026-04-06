export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface ProjectFile {
  name: string;
  path: string;
  content: string;
  language: "swift" | "plist" | "json" | "xml";
}

export interface GenerationState {
  messages: Message[];
  files: ProjectFile[];
  htmlPreview: string;
  isGenerating: boolean;
  appName: string;
}

export interface GenerateRequest {
  messages: Message[];
  projectContext?: ProjectFile[];
}

export interface GenerateChunk {
  type: "token" | "done" | "error";
  content?: string;
  files?: ProjectFile[];
  htmlPreview?: string;
  error?: string;
}

export interface DownloadRequest {
  files: ProjectFile[];
  appName: string;
}
