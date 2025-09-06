import { Button } from "@/components/ui/button"
import LazyVideo from "./lazy-video"

export function Hero() {
  const buttonNew = (
    <Button asChild className="rounded-full bg-blue-500 px-6 text-white hover:bg-blue-400">
      <a href="#contact" rel="noopener noreferrer">
        Get Your Data Solution
      </a>
    </Button>
  )

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.15),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>

      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="mb-5 flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <span className="text-sm font-bold text-white">D</span>
            </div>
            <p className="text-sm uppercase tracking-[0.25em] text-blue-300/80 font-medium">datam</p>
          </div>
          <h1 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block text-white">INTELLIGENT</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-indigo-400 drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]">
              DATA SOLUTIONS
            </span>
            <span className="block text-white">FOR ORGANIZATIONS</span>
          </h1>
          <div className="mt-6">{buttonNew}</div>

          {/* Phone grid mimic */}
          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {phoneData.map((p, i) => {
              const visibility = i <= 2 ? "block" : i === 3 ? "hidden md:block" : i === 4 ? "hidden xl:block" : "hidden"

              return (
                <div key={i} className={visibility}>
                  <PhoneCard title={p.title} sub={p.sub} tone={p.tone} gradient={p.gradient} videoSrc={p.videoSrc} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneCard({
  title = "Analytics",
  sub = "Real-time insights for better decisions.",
  tone = "insights",
  gradient = "from-[#0f172a] via-[#1e3a8a] to-[#1e40af]",
  videoSrc,
}: {
  title?: string
  sub?: string
  tone?: string
  gradient?: string
  videoSrc?: string
}) {
  return (
    <div className="relative rounded-[28px] glass-border bg-gradient-to-br from-slate-900/50 to-blue-950/30 p-2 backdrop-blur-sm border border-blue-500/20 shadow-xl shadow-blue-500/10">
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 to-blue-950">
        <LazyVideo
          src={videoSrc ?? "/placeholder.svg?height=400&width=200&query=data dashboard with charts and graphs"}
          className="absolute inset-0 h-full w-full object-cover"
          autoplay={true}
          loop={true}
          muted={true}
          playsInline={true}
          aria-label={`${title} - ${sub}`}
        />

        <div className="relative z-10 p-3">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/30 shadow-sm" />
          <div className="space-y-1 px-1">
            <div className="text-3xl font-bold leading-snug text-white/95 drop-shadow-lg">{title}</div>
            <p className="text-xs text-white/80">{sub}</p>
            <div className="mt-3 inline-flex items-center rounded-full bg-black/50 backdrop-blur-sm px-2 py-0.5 text-[10px] uppercase tracking-wider text-blue-300 border border-blue-500/30">
              {tone === "insights" ? "datam platform" : tone}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const phoneData = [
  {
    title: "Analytics",
    sub: "Transform raw data into actionable insights.",
    tone: "insights",
    gradient: "from-[#0b0b0b] via-[#0f172a] to-[#020617]",
    videoSrc: "/animated-data-analytics-dashboard-with-real-time-c.jpg",
  },
  {
    title: "Speed",
    sub: "Deploy solutions in days, not months.",
    tone: "deployment",
    gradient: "from-[#0b1a0b] via-[#1e3a8a] to-[#1e40af]",
    videoSrc: "/fast-data-processing-visualization-with-speed-indi.jpg",
  },
  {
    title: "Integration",
    sub: "Connect all your data sources seamlessly.",
    tone: "integration",
    gradient: "from-[#001028] via-[#0b355e] to-[#1e40af]",
    videoSrc: "/data-integration-flow-diagram-with-connected-syste.jpg",
  },
  {
    title: "Scalable",
    sub: "Grow your data capabilities with your business.",
    tone: "scalability",
    gradient: "from-[#0b0b0b] via-[#1f2937] to-[#1e40af]",
    videoSrc: "/scalable-cloud-infrastructure-with-growing-data-vo.jpg",
  },
  {
    title: "Secure",
    sub: "Enterprise-grade security and compliance.",
    tone: "security",
    gradient: "from-[#0b0b0b] via-[#111827] to-[#1e3a8a]",
    videoSrc: "/secure-data-encryption-and-protection-shields.jpg",
  },
]
