"use client";

interface IPhoneFrameProps {
  htmlContent: string;
}

export function IPhoneFrame({ htmlContent }: IPhoneFrameProps) {
  const defaultContent = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;font-family:-apple-system,system-ui,sans-serif;color:#888;background:#000;">
      <div style="font-size:40px;margin-bottom:12px;">📱</div>
      <div style="font-size:14px;font-weight:600;color:#fff;">Preview</div>
      <div style="font-size:12px;margin-top:4px;">Generate an app to see the preview</div>
    </div>
  `;

  return (
    <div className="flex items-center justify-center h-full p-6">
      <div className="relative">
        {/* iPhone 15 Pro frame */}
        <div className="relative w-[280px] h-[572px] rounded-[40px] border-[3px] border-zinc-700 bg-black shadow-2xl overflow-hidden">
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[90px] h-[28px] bg-black rounded-full z-10" />

          {/* Screen */}
          <div className="absolute inset-[3px] rounded-[37px] overflow-hidden bg-black">
            <iframe
              srcDoc={htmlContent || defaultContent}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
              title="App Preview"
            />
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[100px] h-[4px] bg-zinc-600 rounded-full" />
        </div>
      </div>
    </div>
  );
}
