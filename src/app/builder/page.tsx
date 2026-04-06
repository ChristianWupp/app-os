"use client";

export default function BuilderPage() {
  return (
    <div className="flex h-screen bg-background">
      {/* Chat panel — left */}
      <div className="w-[40%] border-r border-border">
        <p className="p-4 text-muted-foreground">Chat panel placeholder</p>
      </div>
      {/* Preview panel — right */}
      <div className="w-[60%]">
        <p className="p-4 text-muted-foreground">Preview panel placeholder</p>
      </div>
    </div>
  );
}
