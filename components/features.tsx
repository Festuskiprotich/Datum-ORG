"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FeaturesContent {
  title: string
  subtitle: string
}

const defaultContent: FeaturesContent = {
  title: "What makes us the best data partner for you.",
  subtitle: "Discover our unique approach to data solutions",
}

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.features) {
          setContent(parsed.features)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section
      id="features"
      className="relative container mx-auto px-4 py-16 sm:py-20 bg-gradient-to-b from-slate-950 via-blue-950/30 to-slate-950"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.2),transparent_50%),radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.2),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(59,130,246,0.1)_49%,rgba(59,130,246,0.1)_51%,transparent_52%)] bg-[size:20px_20px]"></div>
      </div>

      <div className="absolute top-10 right-20 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-lg rotate-45 blur-xl"></div>
      <div className="absolute bottom-10 left-20 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-xl"></div>

      <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl relative z-10 drop-shadow-lg">
        {content.title}
      </h2>

      <div className="grid gap-6 md:grid-cols-2 relative z-10">
        {/* Data Intelligence Card - Hidden on mobile */}
        <Card className="hidden md:block liquid-glass border border-blue-500/30 bg-gradient-to-br from-blue-950/20 to-slate-900/40 backdrop-blur-xl shadow-2xl shadow-blue-500/10">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-blue-300/80 font-medium">DATA INTELLIGENCE</p>
            <CardTitle className="mt-1 text-xl text-white drop-shadow-sm">
              Make data-driven decisions effortlessly
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-blue-500/30 bg-gradient-to-br from-blue-950/50 to-slate-900/50 shadow-lg">
                <Image
                  src="/modern-data-dashboard-with-charts-and-kpis.jpg"
                  alt="Interactive data dashboard showing real-time analytics"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 240px, 45vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 to-transparent"></div>
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-blue-500/30 bg-gradient-to-br from-slate-900/50 to-blue-950/50 shadow-lg">
                <Image
                  src="/data-visualization-with-graphs-and-metrics-display.jpg"
                  alt="Advanced analytics interface with predictive insights"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 240px, 45vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Client Success Card - Always visible */}
        <Card className="liquid-glass border border-blue-500/30 bg-gradient-to-br from-blue-950/20 to-slate-900/40 backdrop-blur-xl shadow-2xl shadow-blue-500/10">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-blue-300/80 font-medium">CLIENT SUCCESS</p>
            <CardTitle className="mt-1 text-xl text-white drop-shadow-sm">
              Datam transformed our data chaos into clear insights — our decision-making improved dramatically
              overnight.
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex items-end gap-4">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 drop-shadow-lg">
                4.9
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-blue-400 text-blue-400 drop-shadow-sm" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-xl border border-blue-500/30 shadow-lg">
                <Image
                  src="/business-team-analyzing-data-reports-and-insights.jpg"
                  width={280}
                  height={160}
                  alt="Business professionals reviewing data analytics reports"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/20 to-transparent"></div>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-blue-500/30 shadow-lg">
                <Image
                  src="/modern-office-with-data-visualization-screens-and-.jpg"
                  width={280}
                  height={160}
                  alt="Modern data operations center with multiple analytics displays"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
