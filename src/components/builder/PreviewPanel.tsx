"use client";

import { useState } from "react";
import { Download, Smartphone, Code2, FolderTree } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { IPhoneFrame } from "./IPhoneFrame";
import { CodeEditor } from "./CodeEditor";
import { FileTree } from "./FileTree";
import type { ProjectFile } from "@/types";

interface PreviewPanelProps {
  files: ProjectFile[];
  htmlPreview: string;
  appName: string;
  onDownload: () => void;
  isGenerating: boolean;
}

export function PreviewPanel({
  files,
  htmlPreview,
  appName,
  onDownload,
  isGenerating,
}: PreviewPanelProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("preview");

  const currentFile = files.find((f) => f.name === selectedFile) || files[0];

  function handleFileSelect(fileName: string) {
    setSelectedFile(fileName);
    setActiveTab("code");
  }

  return (
    <Tabs
      value={activeTab}
      onValueChange={setActiveTab}
      className="flex flex-col h-full"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 shrink-0">
        <TabsList className="bg-card/50 h-9">
          <TabsTrigger value="preview" className="text-xs gap-1.5 h-7">
            <Smartphone className="h-3.5 w-3.5" />
            Preview
          </TabsTrigger>
          <TabsTrigger value="code" className="text-xs gap-1.5 h-7">
            <Code2 className="h-3.5 w-3.5" />
            Code
          </TabsTrigger>
          <TabsTrigger value="files" className="text-xs gap-1.5 h-7">
            <FolderTree className="h-3.5 w-3.5" />
            Files
          </TabsTrigger>
        </TabsList>

        <Button
          variant="outline"
          size="sm"
          className="text-xs gap-1.5 h-8"
          onClick={onDownload}
          disabled={files.length === 0 || isGenerating}
        >
          <Download className="h-3.5 w-3.5" />
          Download Xcode Project
        </Button>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-hidden">
        <TabsContent value="preview" className="h-full mt-0 data-[state=active]:flex">
          <IPhoneFrame htmlContent={htmlPreview} />
        </TabsContent>
        <TabsContent value="code" className="h-full mt-0">
          <CodeEditor
            code={currentFile?.content || ""}
            language="swift"
          />
        </TabsContent>
        <TabsContent value="files" className="h-full mt-0 overflow-auto">
          <FileTree
            files={files}
            selectedFile={selectedFile}
            onSelect={handleFileSelect}
            appName={appName}
          />
        </TabsContent>
      </div>
    </Tabs>
  );
}
