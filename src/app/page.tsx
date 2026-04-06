import Link from "next/link";
import { ArrowRight, Code2, MessageSquare, Smartphone, Download } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Code2 className="h-4 w-4 text-primary" />
          </div>
          <span className="text-lg font-semibold tracking-tight">App OS</span>
        </div>
        <Link
          href="/builder"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Open Builder
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card px-4 py-1.5 text-sm text-muted-foreground mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Powered by Claude Opus
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1]">
            Build premium{" "}
            <span className="text-primary">SwiftUI</span> apps
            <br />
            with AI
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Describe your app idea in plain English. Get a production-ready
            SwiftUI project you can open in Xcode and ship to the App Store.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Start Building
              <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="text-sm text-muted-foreground">
              No account required
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24 border-t border-border/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-12">
            From idea to Xcode project in minutes
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<MessageSquare className="h-5 w-5" />}
              title="Chat-style builder"
              description="Describe your app naturally. Refine it through conversation, just like talking to a developer."
            />
            <FeatureCard
              icon={<Code2 className="h-5 w-5" />}
              title="Real SwiftUI code"
              description="Production-ready Swift code with MVVM architecture, modern APIs, and Apple-quality UI."
            />
            <FeatureCard
              icon={<Smartphone className="h-5 w-5" />}
              title="Live preview"
              description="See your app come to life in a realistic iPhone frame as the AI builds it."
            />
            <FeatureCard
              icon={<Download className="h-5 w-5" />}
              title="Download & ship"
              description="Export a complete Xcode project. Open it, build it, submit to the App Store."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border/50 text-center text-sm text-muted-foreground">
        App OS — Build SwiftUI apps with AI
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border/50 bg-card p-6 hover:border-primary/30 transition-colors">
      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-medium mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
