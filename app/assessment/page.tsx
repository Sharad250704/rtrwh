"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, ArrowRight, MapPin, Home, Users, Calculator } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import RoofAreaLeaflet from "@/components/RoofAreaLeaflet"

interface AssessmentData {
  // Personal Information
  name: string
  email: string
  phone: string

  // Location Details
  address: string
  city: string
  state: string
  pincode: string
  latitude?: string
  longitude?: string

  // Property Details
  roofArea: string
  roofType: string
  numberOfDwellers: string
  availableOpenSpace: string

  // Current Water Usage
  currentWaterSource: string[]
  monthlyWaterBill: string
  waterShortageIssues: boolean

  // Additional Information
  soilType: string
  existingWaterHarvesting: boolean
  budgetRange: string
  additionalNotes: string
}

const initialData: AssessmentData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  roofArea: "",
  roofType: "",
  numberOfDwellers: "",
  availableOpenSpace: "",
  currentWaterSource: [],
  monthlyWaterBill: "",
  waterShortageIssues: false,
  soilType: "",
  existingWaterHarvesting: false,
  budgetRange: "",
  additionalNotes: "",
}

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<AssessmentData>(initialData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [mapAreaSqM, setMapAreaSqM] = useState<number>(0)
  const router = useRouter()

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const updateFormData = useCallback((field: keyof AssessmentData, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  // Convert square meters to square feet for consistency
  const handleMapAreaCalculated = useCallback((areaSqM: number) => {
    setMapAreaSqM(areaSqM)
    const areaSqFt = areaSqM * 10.764 // Convert m² to sq ft
    updateFormData("roofArea", areaSqFt.toFixed(0))
  }, [updateFormData])

  const handleWaterSourceChange = (source: string, checked: boolean) => {
    const currentSources = formData.currentWaterSource
    if (checked) {
      updateFormData("currentWaterSource", [...currentSources, source])
    } else {
      updateFormData(
        "currentWaterSource",
        currentSources.filter((s) => s !== source),
      )
    }
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Store form data in localStorage for now (in real app, would send to API)
    localStorage.setItem("assessmentData", JSON.stringify(formData))

    // Navigate to results page
    router.push("/results")
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.email && formData.phone
      case 2:
        return formData.address && formData.city && formData.state && formData.pincode
      case 3:
        return formData.roofArea && formData.roofType && formData.numberOfDwellers && formData.availableOpenSpace
      case 4:
        return formData.currentWaterSource.length > 0 && formData.budgetRange
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" asChild>
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-lg">RTRWH Assessment</h1>
              <p className="text-sm text-muted-foreground">
                Step {currentStep} of {totalSteps}
              </p>
            </div>
            <div className="w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Let's start with your basic details</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateFormData("name", e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Location Details */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Location Details</CardTitle>
                  <CardDescription>Tell us about your property location</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="address">Property Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => updateFormData("address", e.target.value)}
                  placeholder="Enter your complete property address"
                  rows={3}
                />
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                    placeholder="City name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Select value={formData.state} onValueChange={(value) => updateFormData("state", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="andhra-pradesh">Andhra Pradesh</SelectItem>
                      <SelectItem value="karnataka">Karnataka</SelectItem>
                      <SelectItem value="kerala">Kerala</SelectItem>
                      <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                      <SelectItem value="telangana">Telangana</SelectItem>
                      <SelectItem value="maharashtra">Maharashtra</SelectItem>
                      <SelectItem value="gujarat">Gujarat</SelectItem>
                      <SelectItem value="rajasthan">Rajasthan</SelectItem>
                      <SelectItem value="delhi">Delhi</SelectItem>
                      <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                      <SelectItem value="west-bengal">West Bengal</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">PIN Code *</Label>
                  <Input
                    id="pincode"
                    value={formData.pincode}
                    onChange={(e) => updateFormData("pincode", e.target.value)}
                    placeholder="123456"
                    maxLength={6}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="latitude">Latitude (Optional)</Label>
                  <Input
                    id="latitude"
                    value={formData.latitude || ""}
                    onChange={(e) => updateFormData("latitude", e.target.value)}
                    placeholder="12.9716"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="longitude">Longitude (Optional)</Label>
                  <Input
                    id="longitude"
                    value={formData.longitude || ""}
                    onChange={(e) => updateFormData("longitude", e.target.value)}
                    placeholder="77.5946"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Property Details */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Property Details</CardTitle>
                  <CardDescription>Information about your roof and available space</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs defaultValue="manual" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="manual" className="flex items-center gap-2">
                    <Calculator className="w-4 h-4" />
                    Manual Input
                  </TabsTrigger>
                  <TabsTrigger value="map" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Map Selection
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="manual" className="space-y-6 mt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="roofArea">Roof Area (sq ft) *</Label>
                      <Input
                        id="roofArea"
                        type="number"
                        value={formData.roofArea}
                        onChange={(e) => updateFormData("roofArea", e.target.value)}
                        placeholder="1000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="roofType">Roof Type *</Label>
                      <Select value={formData.roofType} onValueChange={(value) => updateFormData("roofType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select roof type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="concrete">Concrete/RCC</SelectItem>
                          <SelectItem value="tile">Tile Roof</SelectItem>
                          <SelectItem value="metal">Metal Sheet</SelectItem>
                          <SelectItem value="asbestos">Asbestos Sheet</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="map" className="space-y-6 mt-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Interactive Roof Measurement</h4>
                      <p className="text-blue-700 text-sm">
                        Use the satellite map below to precisely measure your roof area by clicking on the corners to draw a polygon.
                      </p>
                    </div>
                    
                    <RoofAreaLeaflet onAreaCalculated={handleMapAreaCalculated} />
                    
                    {mapAreaSqM > 0 && (
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-green-800">Measured Area (m²):</span>
                            <span className="ml-2 text-green-700">{mapAreaSqM.toFixed(2)} m²</span>
                          </div>
                          <div>
                            <span className="font-semibold text-green-800">Converted to sq ft:</span>
                            <span className="ml-2 text-green-700">{formData.roofArea} sq ft</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="roofType">Roof Type *</Label>
                      <Select value={formData.roofType} onValueChange={(value) => updateFormData("roofType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select roof type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="concrete">Concrete/RCC</SelectItem>
                          <SelectItem value="tile">Tile Roof</SelectItem>
                          <SelectItem value="metal">Metal Sheet</SelectItem>
                          <SelectItem value="asbestos">Asbestos Sheet</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="numberOfDwellers">Number of Dwellers *</Label>
                  <Select
                    value={formData.numberOfDwellers}
                    onValueChange={(value) => updateFormData("numberOfDwellers", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select number" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2">1-2 people</SelectItem>
                      <SelectItem value="3-4">3-4 people</SelectItem>
                      <SelectItem value="5-6">5-6 people</SelectItem>
                      <SelectItem value="7-8">7-8 people</SelectItem>
                      <SelectItem value="9+">9+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="availableOpenSpace">Available Open Space (sq ft) *</Label>
                  <Input
                    id="availableOpenSpace"
                    type="number"
                    value={formData.availableOpenSpace}
                    onChange={(e) => updateFormData("availableOpenSpace", e.target.value)}
                    placeholder="500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="soilType">Soil Type</Label>
                <Select value={formData.soilType} onValueChange={(value) => updateFormData("soilType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select soil type (if known)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clay">Clay</SelectItem>
                    <SelectItem value="sandy">Sandy</SelectItem>
                    <SelectItem value="loamy">Loamy</SelectItem>
                    <SelectItem value="rocky">Rocky</SelectItem>
                    <SelectItem value="unknown">Don't know</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Water Usage & Budget */}
        {currentStep === 4 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Water Usage & Budget</CardTitle>
                  <CardDescription>Current water usage and investment preferences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Current Water Sources * (Select all that apply)</Label>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    "Municipal Water Supply",
                    "Borewell/Tube well",
                    "Open Well",
                    "Water Tanker",
                    "Community Well",
                    "Other Sources",
                  ].map((source) => (
                    <div key={source} className="flex items-center space-x-2">
                      <Checkbox
                        id={source}
                        checked={formData.currentWaterSource.includes(source)}
                        onCheckedChange={(checked) => handleWaterSourceChange(source, checked as boolean)}
                      />
                      <Label htmlFor={source} className="text-sm font-normal">
                        {source}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="monthlyWaterBill">Monthly Water Bill (₹)</Label>
                  <Input
                    id="monthlyWaterBill"
                    type="number"
                    value={formData.monthlyWaterBill}
                    onChange={(e) => updateFormData("monthlyWaterBill", e.target.value)}
                    placeholder="2000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budgetRange">Budget Range *</Label>
                  <Select value={formData.budgetRange} onValueChange={(value) => updateFormData("budgetRange", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-50k">Under ₹50,000</SelectItem>
                      <SelectItem value="50k-1l">₹50,000 - ₹1,00,000</SelectItem>
                      <SelectItem value="1l-2l">₹1,00,000 - ₹2,00,000</SelectItem>
                      <SelectItem value="2l-5l">₹2,00,000 - ₹5,00,000</SelectItem>
                      <SelectItem value="above-5l">Above ₹5,00,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="waterShortage"
                    checked={formData.waterShortageIssues}
                    onCheckedChange={(checked) => updateFormData("waterShortageIssues", checked as boolean)}
                  />
                  <Label htmlFor="waterShortage" className="text-sm font-normal">
                    I face water shortage issues during summer months
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="existingHarvesting"
                    checked={formData.existingWaterHarvesting}
                    onCheckedChange={(checked) => updateFormData("existingWaterHarvesting", checked as boolean)}
                  />
                  <Label htmlFor="existingHarvesting" className="text-sm font-normal">
                    I already have some form of rainwater harvesting system
                  </Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Additional Notes (Optional)</Label>
                <Textarea
                  id="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={(e) => updateFormData("additionalNotes", e.target.value)}
                  placeholder="Any additional information about your property or specific requirements..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center gap-2 bg-transparent"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button onClick={handleNext} disabled={!isStepValid()} className="flex items-center gap-2">
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!isStepValid() || isSubmitting}
              className="flex items-center gap-2"
            >
              {isSubmitting ? "Processing..." : "Get Assessment"}
              <Calculator className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
