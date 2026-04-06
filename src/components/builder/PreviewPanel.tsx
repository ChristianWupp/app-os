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
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between w-full">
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

          <div className="mt-3 h-[calc(100vh-120px)]">
            <TabsContent value="preview" className="h-full mt-0">
              <IPhoneFrame htmlContent={htmlPreview} />
            </TabsContent>
            <TabsContent value="code" className="h-full mt-0">
              <CodeEditor
                code={currentFile?.content || ""}
                language="swift"
              />
            </TabsContent>
            <TabsContent value="files" className="h-full mt-0">
              <FileTree
                files={files}
                selectedFile={selectedFile}
                onSelect={handleFileSelect}
                appName={appName}
              />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
