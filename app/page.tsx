"use client"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Droplets, Calculator, BarChart3, Leaf, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { LanguageSelector } from "@/components/language-selector"
import { useLanguage } from "@/hooks/use-language"

export default function HomePage() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-xl text-foreground">RTRWH Assessment</h1>
                <p className="text-sm text-muted-foreground">Rainwater Harvesting Calculator</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
              <Button asChild>
                <Link href="/assessment">{t.startAssessment}</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 font-[family-name:var(--font-playfair)]">
            {t.heroTitle}
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 leading-relaxed">{t.heroDescription}</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="/assessment">
                {t.startAssessment} <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              {t.learnMore}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 font-[family-name:var(--font-playfair)]">
            {t.featuresTitle}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Calculator className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Feasibility Analysis</CardTitle>
                <CardDescription>
                  Get detailed feasibility assessment for rooftop rainwater harvesting based on your location and roof
                  specifications.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Data Visualization</CardTitle>
                <CardDescription>
                  View rainfall patterns, runoff capacity, and seasonal water collection potential through interactive
                  charts.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Sustainability Impact</CardTitle>
                <CardDescription>
                  Understand your environmental impact and contribution to groundwater conservation efforts.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* What You'll Get Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 font-[family-name:var(--font-playfair)]">
            {t.whatYouGetTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Personalized Recommendations</h3>
                  <p className="text-muted-foreground">
                    Suggested RTRWH structures and artificial recharge systems tailored to your property.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Technical Specifications</h3>
                  <p className="text-muted-foreground">
                    Detailed dimensions for recharge pits, trenches, and shafts based on your site conditions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Local Environmental Data</h3>
                  <p className="text-muted-foreground">
                    Information about local aquifers, groundwater levels, and rainfall patterns.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Cost Analysis</h3>
                  <p className="text-muted-foreground">
                    Comprehensive cost estimation and cost-benefit analysis for your rainwater harvesting system.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Water Collection Potential</h3>
                  <p className="text-muted-foreground">
                    Calculate your annual rainwater collection capacity and seasonal variations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Implementation Guide</h3>
                  <p className="text-muted-foreground">
                    Step-by-step guidance for implementing your rainwater harvesting system.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary/5">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-6 font-[family-name:var(--font-playfair)]">{t.ctaTitle}</h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">{t.ctaDescription}</p>
          <Button size="lg" asChild className="text-lg px-8">
            <Link href="/assessment">
              {t.startAssessment} <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-card/50">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            Developed by Team Aqua Minds | &copy; SIH {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
