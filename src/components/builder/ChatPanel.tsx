"use client";

import { useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MessageBubble, TypingIndicator } from "./MessageBubble";
import type { Message } from "@/types";

interface ChatPanelProps {
  messages: Message[];
  isGenerating: boolean;
  onSend: (content: string) => void;
}

export function ChatPanel({ messages, isGenerating, onSend }: ChatPanelProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      const el = scrollRef.current.querySelector("[data-radix-scroll-area-viewport]");
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  function handleSubmit() {
    const value = inputRef.current?.value.trim();
    if (!value || isGenerating) return;
    onSend(value);
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border/50">
        <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <span className="text-primary text-sm font-bold">AI</span>
        </div>
        <div>
          <h2 className="text-sm font-medium">App OS Builder</h2>
          <p className="text-xs text-muted-foreground">
            Describe your SwiftUI app
          </p>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollRef} className="flex-1 px-5 py-4">
        <div className="flex flex-col gap-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-primary text-lg font-bold">AI</span>
              </div>
              <h3 className="text-sm font-medium mb-1">
                What do you want to build?
              </h3>
              <p className="text-xs text-muted-foreground max-w-[240px]">
                Describe your SwiftUI app idea and I&apos;ll generate the code for
                you.
              </p>
            </div>
          )}
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isGenerating && <TypingIndicator />}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border/50">
        <div className="flex items-end gap-2">
          <Textarea
            ref={inputRef}
            placeholder="Describe your app..."
            className="min-h-[44px] max-h-[120px] resize-none bg-card border-border/50 text-sm"
            rows={1}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
          />
          <Button
            size="icon"
            onClick={handleSubmit}
            disabled={isGenerating}
            className="h-[44px] w-[44px] shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
