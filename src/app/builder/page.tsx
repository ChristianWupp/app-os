"use client";

import { useState, useCallback, useRef } from "react";
import { ChatPanel } from "@/components/builder/ChatPanel";
import { PreviewPanel } from "@/components/builder/PreviewPanel";
import { parseAIResponse, extractAppName } from "@/lib/parser";
import type { Message, ProjectFile } from "@/types";

export default function BuilderPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [htmlPreview, setHtmlPreview] = useState("");
  const [appName, setAppName] = useState("MyApp");
  const [isGenerating, setIsGenerating] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const handleSend = useCallback(
    async (content: string) => {
      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content,
        timestamp: Date.now(),
      };

      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setIsGenerating(true);

      abortRef.current = new AbortController();

      try {
        const apiMessages = [...messages, userMsg].map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiMessages }),
          signal: abortRef.current.signal,
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || `HTTP ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

          for (const line of lines) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              if (parsed.type === "token" && parsed.content) {
                fullText += parsed.content;
                setMessages((prev) => {
                  const updated = [...prev];
                  const last = updated[updated.length - 1];
                  if (last.role === "assistant") {
                    updated[updated.length - 1] = {
                      ...last,
                      content: fullText,
                    };
                  }
                  return updated;
                });
              } else if (parsed.type === "done") {
                // Parse final content for files and preview
                const { files: newFiles, htmlPreview: newPreview } =
                  parseAIResponse(fullText);
                if (newFiles.length > 0) {
                  setFiles((prev) => {
                    // Merge: update existing files, add new ones
                    const fileMap = new Map(prev.map((f) => [f.name, f]));
                    for (const f of newFiles) fileMap.set(f.name, f);
                    return Array.from(fileMap.values());
                  });
                  setAppName(extractAppName(newFiles));
                }
                if (newPreview) setHtmlPreview(newPreview);
              }
            } catch {
              // Skip malformed chunks
            }
          }
        }

        // Also parse at the end in case "done" event wasn't sent
        const { files: finalFiles, htmlPreview: finalPreview } =
          parseAIResponse(fullText);
        if (finalFiles.length > 0) {
          setFiles((prev) => {
            const fileMap = new Map(prev.map((f) => [f.name, f]));
            for (const f of finalFiles) fileMap.set(f.name, f);
            return Array.from(fileMap.values());
          });
          setAppName(extractAppName(finalFiles));
        }
        if (finalPreview) setHtmlPreview(finalPreview);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setMessages((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          if (last.role === "assistant" && !last.content) {
            updated[updated.length - 1] = {
              ...last,
              content: `Error: ${err instanceof Error ? err.message : "Something went wrong"}. Please try again.`,
            };
          }
          return updated;
        });
      } finally {
        setIsGenerating(false);
      }
    },
    [messages]
  );

  async function handleDownload() {
    if (files.length === 0) return;

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ files, appName }),
      });

      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${appName}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Chat panel — left */}
      <div className="w-[40%] min-w-[340px] border-r border-border/50">
        <ChatPanel
          messages={messages}
          isGenerating={isGenerating}
          onSend={handleSend}
        />
      </div>

      {/* Preview panel — right */}
      <div className="flex-1">
        <PreviewPanel
          files={files}
          htmlPreview={htmlPreview}
          appName={appName}
          onDownload={handleDownload}
          isGenerating={isGenerating}
        />
      </div>
    </div>
  );
}
