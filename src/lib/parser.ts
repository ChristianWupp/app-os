import type { ProjectFile } from "@/types";

/**
 * Parse AI response to extract Swift files and HTML preview.
 */
export function parseAIResponse(content: string): {
  files: ProjectFile[];
  htmlPreview: string;
} {
  const files: ProjectFile[] = [];
  let htmlPreview = "";

  // Extract Swift code blocks
  const swiftRegex = /```swift\s*\n\/\/ File:\s*(.+?)\n([\s\S]*?)```/g;
  let match;
  while ((match = swiftRegex.exec(content)) !== null) {
    const name = match[1].trim();
    const code = match[2].trim();
    files.push({
      name,
      path: name,
      content: code,
      language: "swift",
    });
  }

  // If no named files found, try to extract any swift block as ContentView.swift
  if (files.length === 0) {
    const genericSwift = /```swift\s*\n([\s\S]*?)```/g;
    let idx = 0;
    while ((match = genericSwift.exec(content)) !== null) {
      const name = idx === 0 ? "ContentView.swift" : `View${idx}.swift`;
      files.push({
        name,
        path: name,
        content: match[1].trim(),
        language: "swift",
      });
      idx++;
    }
  }

  // Extract HTML preview
  const htmlRegex = /```html\s*\n(?:<!--\s*Preview\s*-->\s*\n)?([\s\S]*?)```/;
  const htmlMatch = htmlRegex.exec(content);
  if (htmlMatch) {
    htmlPreview = htmlMatch[1].trim();
  }

  return { files, htmlPreview };
}

/**
 * Extract the app name from the AI response or files.
 */
export function extractAppName(files: ProjectFile[]): string {
  const appFile = files.find((f) => f.name.endsWith("App.swift"));
  if (appFile) {
    return appFile.name.replace("App.swift", "").replace(".swift", "");
  }
  return "MyApp";
}
