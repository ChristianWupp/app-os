"use client";

import { FileCode2, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectFile } from "@/types";

interface FileTreeProps {
  files: ProjectFile[];
  selectedFile: string | null;
  onSelect: (fileName: string) => void;
  appName: string;
}

function getFileIcon(name: string) {
  if (name.endsWith(".swift")) return <FileCode2 className="h-4 w-4 text-orange-400" />;
  if (name.endsWith(".plist")) return <FileCode2 className="h-4 w-4 text-green-400" />;
  return <FileCode2 className="h-4 w-4 text-muted-foreground" />;
}

export function FileTree({ files, selectedFile, onSelect, appName }: FileTreeProps) {
  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-sm text-muted-foreground p-6 text-center">
        <FolderOpen className="h-8 w-8 mb-3 opacity-40" />
        <p>No files yet</p>
        <p className="text-xs mt-1">Generate an app to see the project structure</p>
      </div>
    );
  }

  return (
    <div className="p-3">
      {/* Project root */}
      <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground">
        <FolderOpen className="h-4 w-4" />
        <span className="font-medium">{appName || "MyApp"}.xcodeproj</span>
      </div>

      {/* Files */}
      <div className="ml-4 mt-1 flex flex-col gap-0.5">
        {files.map((file) => (
          <button
            key={file.name}
            onClick={() => onSelect(file.name)}
            className={cn(
              "flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-left w-full transition-colors",
              selectedFile === file.name
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-card hover:text-foreground"
            )}
          >
            {getFileIcon(file.name)}
            <span className="truncate">{file.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
