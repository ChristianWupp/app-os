import { NextRequest } from "next/server";
import JSZip from "jszip";
import {
  generatePbxproj,
  generateInfoPlist,
} from "@/lib/xcode-template";
import type { ProjectFile } from "@/types";

export async function POST(req: NextRequest) {
  let body: { files: ProjectFile[]; appName: string };
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const { files, appName } = body;
  if (!files || !Array.isArray(files) || files.length === 0) {
    return new Response("files array required", { status: 400 });
  }

  const safeName = appName.replace(/[^a-zA-Z0-9]/g, "") || "MyApp";

  const zip = new JSZip();
  const root = zip.folder(safeName)!;

  // .xcodeproj/project.pbxproj
  const xcodeproj = root.folder(`${safeName}.xcodeproj`)!;
  xcodeproj.file("project.pbxproj", generatePbxproj(safeName, files));

  // Source files folder
  const srcFolder = root.folder(safeName)!;

  // Add all Swift files
  for (const file of files) {
    srcFolder.file(file.name, file.content);
  }

  // Ensure app entry point exists
  const hasAppFile = files.some((f) => f.name.endsWith("App.swift"));
  if (!hasAppFile) {
    srcFolder.file(
      `${safeName}App.swift`,
      `import SwiftUI

@main
struct ${safeName}App: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}
`
    );
  }

  // Info.plist
  srcFolder.file("Info.plist", generateInfoPlist(safeName));

  // Assets.xcassets
  const assets = srcFolder.folder("Assets.xcassets")!;
  assets.file(
    "Contents.json",
    JSON.stringify(
      { info: { version: 1, author: "xcode" } },
      null,
      2
    )
  );

  const accentColor = assets.folder("AccentColor.colorset")!;
  accentColor.file(
    "Contents.json",
    JSON.stringify(
      {
        colors: [{ idiom: "universal" }],
        info: { version: 1, author: "xcode" },
      },
      null,
      2
    )
  );

  const appIcon = assets.folder("AppIcon.appiconset")!;
  appIcon.file(
    "Contents.json",
    JSON.stringify(
      {
        images: [{ idiom: "universal", platform: "ios", size: "1024x1024" }],
        info: { version: 1, author: "xcode" },
      },
      null,
      2
    )
  );

  const zipBlob = await zip.generateAsync({ type: "arraybuffer" });

  return new Response(zipBlob, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${safeName}.zip"`,
    },
  });
}
