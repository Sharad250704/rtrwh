"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Droplets,
  TrendingUp,
  Calculator,
  Leaf,
  Download,
  Share2,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { calculateRainwaterHarvesting, type AssessmentData, type CalculationResults } from "@/lib/calculations"

export default function ResultsPage() {
  const [results, setResults] = useState<CalculationResults | null>(null)
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get assessment data from localStorage
    const storedData = localStorage.getItem("assessmentData")
    if (!storedData) {
      router.push("/assessment")
      return
    }

    try {
      const data: AssessmentData = JSON.parse(storedData)
      setAssessmentData(data)

      // Calculate results
      const calculatedResults = calculateRainwaterHarvesting(data)
      setResults(calculatedResults)
      setLoading(false)
    } catch (error) {
      console.error("Error processing assessment data:", error)
      router.push("/assessment")
    }
  }, [router])

  if (loading || !results || !assessmentData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Calculating your rainwater harvesting potential...</p>
        </div>
      </div>
    )
  }

  const getFeasibilityColor = (status: string) => {
    switch (status) {
      case "Excellent":
        return "bg-green-500"
      case "Good":
        return "bg-blue-500"
      case "Fair":
        return "bg-yellow-500"
      case "Poor":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getFeasibilityIcon = (status: string) => {
    switch (status) {
      case "Excellent":
        return <CheckCircle className="w-5 h-5" />
      case "Good":
        return <CheckCircle className="w-5 h-5" />
      case "Fair":
        return <AlertCircle className="w-5 h-5" />
      case "Poor":
        return <AlertCircle className="w-5 h-5" />
      default:
        return <Info className="w-5 h-5" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" asChild>
              <Link href="/assessment" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Assessment
              </Link>
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-lg">Assessment Results</h1>
              <p className="text-sm text-muted-foreground">for {assessmentData.name}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Droplets className="w-8 h-8 text-primary" />
                <Badge className={getFeasibilityColor(results.feasibility.status)}>{results.feasibility.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{results.waterCollection.annualPotential.toLocaleString()}L</div>
              <p className="text-sm text-muted-foreground">Annual Collection Potential</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <TrendingUp className="w-8 h-8 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{results.waterCollection.efficiency}%</div>
              <p className="text-sm text-muted-foreground">System Efficiency</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <Calculator className="w-8 h-8 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">₹{results.costEstimate.standard.min.toLocaleString()}</div>
              <p className="text-sm text-muted-foreground">Estimated Investment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <Leaf className="w-8 h-8 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{results.costEstimate.paybackPeriod}</div>
              <p className="text-sm text-muted-foreground">Years Payback Period</p>
            </CardContent>
          </Card>
        </div>

        {/* Feasibility Assessment */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${getFeasibilityColor(results.feasibility.status)}`}
              >
                {getFeasibilityIcon(results.feasibility.status)}
              </div>
              <div>
                <CardTitle>Feasibility Assessment</CardTitle>
                <CardDescription>
                  Your property has {results.feasibility.status.toLowerCase()} potential for rainwater harvesting
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Feasibility Score</span>
                <span>{results.feasibility.score}/100</span>
              </div>
              <Progress value={results.feasibility.score} className="h-2" />
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Key Factors:</h4>
              <ul className="space-y-1">
                {results.feasibility.factors.map((factor, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Results Tabs */}
        <Tabs defaultValue="collection" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="collection">Water Collection</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="environmental">Environmental</TabsTrigger>
            <TabsTrigger value="costs">Cost Analysis</TabsTrigger>
            <TabsTrigger value="technical">Technical Specs</TabsTrigger>
          </TabsList>

          <TabsContent value="collection" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Collection Potential</CardTitle>
                  <CardDescription>Estimated rainwater collection capacity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Annual Potential:</span>
                    <span className="font-semibold">{results.waterCollection.annualPotential.toLocaleString()} L</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Average:</span>
                    <span className="font-semibold">{results.waterCollection.monthlyAverage.toLocaleString()} L</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Daily Average:</span>
                    <span className="font-semibold">{results.waterCollection.dailyAverage.toLocaleString()} L</span>
                  </div>
                  <div className="flex justify-between">
                    <span>System Efficiency:</span>
                    <span className="font-semibold">{results.waterCollection.efficiency}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Distribution</CardTitle>
                  <CardDescription>Seasonal variation in collection</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {["Monsoon (Jun-Sep)", "Post-Monsoon (Oct-Jan)", "Summer (Feb-May)"].map((season, index) => {
                      const percentages = [60, 25, 15]
                      const amount = Math.round((results.waterCollection.annualPotential * percentages[index]) / 100)
                      return (
                        <div key={season}>
                          <div className="flex justify-between text-sm mb-1">
                            <span>{season}</span>
                            <span>{amount.toLocaleString()} L</span>
                          </div>
                          <Progress value={percentages[index]} className="h-2" />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recommended System</CardTitle>
                <CardDescription>Customized recommendations for your property</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Primary Structure:</h4>
                  <p className="text-muted-foreground">{results.recommendations.primaryStructure}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Additional Structures:</h4>
                  <div className="flex flex-wrap gap-2">
                    {results.recommendations.secondaryStructures.map((structure, index) => (
                      <Badge key={index} variant="secondary">
                        {structure}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h5 className="font-semibold mb-2">Recharge Pit</h5>
                    <p className="text-sm text-muted-foreground">
                      Diameter: {results.recommendations.dimensions.rechargePit.diameter}m
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Depth: {results.recommendations.dimensions.rechargePit.depth}m
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h5 className="font-semibold mb-2">Infiltration Trench</h5>
                    <p className="text-sm text-muted-foreground">
                      Length: {results.recommendations.dimensions.trench.length}m
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Width: {results.recommendations.dimensions.trench.width}m
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Depth: {results.recommendations.dimensions.trench.depth}m
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h5 className="font-semibold mb-2">Storage Tank</h5>
                    <p className="text-sm text-muted-foreground">
                      Capacity: {results.recommendations.dimensions.tank.capacity.toLocaleString()}L
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Dimensions: {results.recommendations.dimensions.tank.dimensions}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="environmental" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Local Hydrogeology</CardTitle>
                  <CardDescription>Environmental factors affecting your system</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h5 className="font-semibold mb-1">Aquifer Type:</h5>
                    <p className="text-sm text-muted-foreground">{results.environmental.aquiferType}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Groundwater Depth:</h5>
                    <p className="text-sm text-muted-foreground">{results.environmental.groundwaterDepth}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Recharge Rate:</h5>
                    <p className="text-sm text-muted-foreground">{results.environmental.rechargeRate} mm/year</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Environmental Impact</CardTitle>
                  <CardDescription>Your contribution to sustainability</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {results.environmental.environmentalImpact}
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="costs" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Basic System", cost: results.costEstimate.basic, description: "Essential components only" },
                { name: "Standard System", cost: results.costEstimate.standard, description: "Recommended setup" },
                { name: "Premium System", cost: results.costEstimate.premium, description: "Advanced features" },
              ].map((system, index) => (
                <Card key={system.name} className={index === 1 ? "border-primary" : ""}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {system.name}
                      {index === 1 && <Badge>Recommended</Badge>}
                    </CardTitle>
                    <CardDescription>{system.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-2xl font-bold mb-1">
                        ₹{system.cost.min.toLocaleString()} - ₹{system.cost.max.toLocaleString()}
                      </div>
                      <p className="text-sm text-muted-foreground">Installation cost</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Return on Investment</CardTitle>
                <CardDescription>Financial benefits over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold mb-2">Payback Period:</h5>
                    <p className="text-2xl font-bold text-primary">{results.costEstimate.paybackPeriod} years</p>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">Long-term Benefits:</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Reduced water bills</li>
                      <li>• Increased property value</li>
                      <li>• Water security during shortages</li>
                      <li>• Environmental contribution</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Specifications</CardTitle>
                  <CardDescription>Technical requirements for your system</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h5 className="font-semibold mb-2">Recommended Pipe Size:</h5>
                    <p className="text-sm text-muted-foreground">{results.technicalSpecs.pipeSize}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">Filter Layers (top to bottom):</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {results.technicalSpecs.filterLayers.map((layer, index) => (
                        <li key={index}>• {layer}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">Storage Options:</h5>
                    <div className="flex flex-wrap gap-2">
                      {results.technicalSpecs.storageOptions.map((option, index) => (
                        <Badge key={index} variant="outline">
                          {option}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Maintenance Schedule</CardTitle>
                  <CardDescription>Keep your system running efficiently</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {results.technicalSpecs.maintenanceSchedule.map((task, index) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button size="lg" className="px-8">
            Get Professional Consultation
          </Button>
          <Button variant="outline" size="lg" className="px-8 bg-transparent">
            Find Local Contractors
          </Button>
          <Button variant="outline" size="lg" asChild className="px-8 bg-transparent">
            <Link href="/assessment">Take Another Assessment</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
