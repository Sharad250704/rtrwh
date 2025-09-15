// Rainfall data by state (annual average in mm)
const RAINFALL_DATA: Record<string, number> = {
  "andhra-pradesh": 940,
  karnataka: 1139,
  kerala: 3055,
  "tamil-nadu": 998,
  telangana: 906,
  maharashtra: 1181,
  gujarat: 803,
  rajasthan: 531,
  delhi: 611,
  "uttar-pradesh": 1025,
  "west-bengal": 1582,
  other: 1000, // Default average
}

// Runoff coefficients by roof type
const RUNOFF_COEFFICIENTS: Record<string, number> = {
  concrete: 0.85,
  tile: 0.75,
  metal: 0.9,
  asbestos: 0.8,
  other: 0.75,
}

// Water demand per person per day (liters)
const WATER_DEMAND_PER_PERSON = 135

// Soil infiltration rates (mm/hr)
const SOIL_INFILTRATION: Record<string, number> = {
  clay: 2,
  sandy: 25,
  loamy: 8,
  rocky: 1,
  unknown: 8, // Default to loamy
}

export interface AssessmentData {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  latitude?: string
  longitude?: string
  roofArea: string
  roofType: string
  numberOfDwellers: string
  availableOpenSpace: string
  currentWaterSource: string[]
  monthlyWaterBill: string
  waterShortageIssues: boolean
  soilType: string
  existingWaterHarvesting: boolean
  budgetRange: string
  additionalNotes: string
}

export interface CalculationResults {
  feasibility: {
    score: number
    status: "Excellent" | "Good" | "Fair" | "Poor"
    factors: string[]
  }
  waterCollection: {
    annualPotential: number // liters
    monthlyAverage: number // liters
    dailyAverage: number // liters
    efficiency: number // percentage
  }
  recommendations: {
    primaryStructure: string
    secondaryStructures: string[]
    dimensions: {
      rechargePit: { diameter: number; depth: number }
      trench: { length: number; width: number; depth: number }
      tank: { capacity: number; dimensions: string }
    }
  }
  environmental: {
    aquiferType: string
    groundwaterDepth: string
    rechargeRate: number // mm/year
    environmentalImpact: string
  }
  costEstimate: {
    basic: { min: number; max: number }
    standard: { min: number; max: number }
    premium: { min: number; max: number }
    paybackPeriod: number // years
  }
  technicalSpecs: {
    filterLayers: string[]
    pipeSize: string
    storageOptions: string[]
    maintenanceSchedule: string[]
  }
}

export function calculateRainwaterHarvesting(data: AssessmentData): CalculationResults {
  const roofArea = Number.parseFloat(data.roofArea) || 0
  const openSpace = Number.parseFloat(data.availableOpenSpace) || 0
  const dwellers = getDwellerCount(data.numberOfDwellers)
  const annualRainfall = RAINFALL_DATA[data.state] || 1000
  const runoffCoeff = RUNOFF_COEFFICIENTS[data.roofType] || 0.75
  const monthlyBill = Number.parseFloat(data.monthlyWaterBill) || 0

  // Calculate water collection potential
  const annualCollection = roofArea * annualRainfall * runoffCoeff * 0.001 * 1000 // Convert to liters
  const monthlyCollection = annualCollection / 12
  const dailyCollection = annualCollection / 365

  // Calculate efficiency based on various factors
  const efficiency = calculateEfficiency(data, roofArea, openSpace)

  // Determine feasibility
  const feasibility = calculateFeasibility(data, roofArea, openSpace, annualCollection, dwellers)

  // Generate recommendations
  const recommendations = generateRecommendations(data, roofArea, openSpace, annualCollection)

  // Environmental analysis
  const environmental = analyzeEnvironmentalFactors(data, annualCollection)

  // Cost estimation
  const costEstimate = calculateCosts(data, roofArea, openSpace, monthlyBill)

  // Technical specifications
  const technicalSpecs = generateTechnicalSpecs(data, roofArea, annualCollection)

  return {
    feasibility,
    waterCollection: {
      annualPotential: Math.round(annualCollection),
      monthlyAverage: Math.round(monthlyCollection),
      dailyAverage: Math.round(dailyCollection),
      efficiency: Math.round(efficiency),
    },
    recommendations,
    environmental,
    costEstimate,
    technicalSpecs,
  }
}

function getDwellerCount(dwellerRange: string): number {
  const ranges: Record<string, number> = {
    "1-2": 1.5,
    "3-4": 3.5,
    "5-6": 5.5,
    "7-8": 7.5,
    "9+": 10,
  }
  return ranges[dwellerRange] || 4
}

function calculateEfficiency(data: AssessmentData, roofArea: number, openSpace: number): number {
  let efficiency = 70 // Base efficiency

  // Roof type factor
  if (data.roofType === "concrete" || data.roofType === "metal") efficiency += 10
  if (data.roofType === "tile") efficiency += 5

  // Area factor
  if (roofArea > 1500) efficiency += 10
  else if (roofArea > 1000) efficiency += 5

  // Open space factor
  if (openSpace > 500) efficiency += 5

  // Existing system factor
  if (data.existingWaterHarvesting) efficiency -= 10

  // Soil type factor
  if (data.soilType === "sandy" || data.soilType === "loamy") efficiency += 5

  return Math.min(efficiency, 95) // Cap at 95%
}

function calculateFeasibility(
  data: AssessmentData,
  roofArea: number,
  openSpace: number,
  annualCollection: number,
  dwellers: number,
): CalculationResults["feasibility"] {
  const factors: string[] = []
  let score = 0

  // Annual water demand
  const annualDemand = dwellers * WATER_DEMAND_PER_PERSON * 365

  // Collection vs demand ratio
  const collectionRatio = annualCollection / annualDemand
  if (collectionRatio > 0.8) {
    score += 30
    factors.push("High water collection potential relative to household demand")
  } else if (collectionRatio > 0.5) {
    score += 20
    factors.push("Moderate water collection potential")
  } else {
    score += 10
    factors.push("Limited water collection potential")
  }

  // Roof area adequacy
  if (roofArea > 1200) {
    score += 25
    factors.push("Excellent roof area for rainwater collection")
  } else if (roofArea > 800) {
    score += 20
    factors.push("Good roof area available")
  } else {
    score += 10
    factors.push("Limited roof area")
  }

  // Available space for structures
  if (openSpace > 400) {
    score += 20
    factors.push("Sufficient space for recharge structures")
  } else if (openSpace > 200) {
    score += 15
    factors.push("Adequate space available")
  } else {
    score += 5
    factors.push("Limited space for ground structures")
  }

  // Soil suitability
  if (data.soilType === "sandy" || data.soilType === "loamy") {
    score += 15
    factors.push("Soil type favorable for groundwater recharge")
  } else if (data.soilType === "clay") {
    score += 5
    factors.push("Clay soil may require additional filtration")
  }

  // Water shortage issues
  if (data.waterShortageIssues) {
    score += 10
    factors.push("High need due to existing water shortage issues")
  }

  let status: CalculationResults["feasibility"]["status"]
  if (score >= 80) status = "Excellent"
  else if (score >= 65) status = "Good"
  else if (score >= 45) status = "Fair"
  else status = "Poor"

  return { score, status, factors }
}

function generateRecommendations(
  data: AssessmentData,
  roofArea: number,
  openSpace: number,
  annualCollection: number,
): CalculationResults["recommendations"] {
  const dwellers = getDwellerCount(data.numberOfDwellers)

  // Primary structure recommendation
  let primaryStructure = "Rooftop Rainwater Harvesting with Storage Tank"
  if (openSpace > 300 && data.soilType !== "rocky") {
    primaryStructure = "Combined Rooftop Collection with Groundwater Recharge"
  }

  // Secondary structures
  const secondaryStructures: string[] = []
  if (openSpace > 200) secondaryStructures.push("Recharge Pit")
  if (openSpace > 400) secondaryStructures.push("Infiltration Trench")
  if (data.soilType === "clay") secondaryStructures.push("Sand Filter System")
  if (roofArea > 1000) secondaryStructures.push("First Flush Diverter")

  // Calculate dimensions
  const rechargePitDiameter = Math.min(Math.max(Math.sqrt(roofArea / 100), 3), 6)
  const rechargePitDepth = data.soilType === "rocky" ? 2 : 3

  const trenchLength = Math.min(openSpace / 20, 30)
  const trenchWidth = 1.5
  const trenchDepth = 2

  const tankCapacity = Math.min(annualCollection * 0.1, dwellers * 1000) // 10% of annual or 1000L per person
  const tankDimensions = `${Math.ceil(Math.cbrt(tankCapacity / 1000) * 1.2)}m × ${Math.ceil(Math.cbrt(tankCapacity / 1000) * 1.2)}m × ${Math.ceil(Math.cbrt(tankCapacity / 1000))}m`

  return {
    primaryStructure,
    secondaryStructures,
    dimensions: {
      rechargePit: {
        diameter: Math.round(rechargePitDiameter * 10) / 10,
        depth: rechargePitDepth,
      },
      trench: {
        length: Math.round(trenchLength),
        width: trenchWidth,
        depth: trenchDepth,
      },
      tank: {
        capacity: Math.round(tankCapacity),
        dimensions: tankDimensions,
      },
    },
  }
}

function analyzeEnvironmentalFactors(
  data: AssessmentData,
  annualCollection: number,
): CalculationResults["environmental"] {
  // Simplified aquifer analysis based on location
  const aquiferTypes: Record<string, string> = {
    kerala: "Laterite and Crystalline Rock Aquifer",
    "tamil-nadu": "Crystalline Rock and Sedimentary Aquifer",
    karnataka: "Hard Rock and Alluvial Aquifer",
    "andhra-pradesh": "Crystalline Rock and Alluvial Aquifer",
    telangana: "Crystalline Rock Aquifer",
    maharashtra: "Basaltic and Alluvial Aquifer",
    gujarat: "Alluvial and Hard Rock Aquifer",
    rajasthan: "Sandstone and Alluvial Aquifer",
    delhi: "Alluvial Aquifer",
    "uttar-pradesh": "Alluvial Aquifer",
    "west-bengal": "Alluvial Aquifer",
  }

  const groundwaterDepths: Record<string, string> = {
    kerala: "5-15 meters",
    "tamil-nadu": "8-25 meters",
    karnataka: "10-30 meters",
    "andhra-pradesh": "12-35 meters",
    telangana: "15-40 meters",
    maharashtra: "10-25 meters",
    gujarat: "20-50 meters",
    rajasthan: "25-80 meters",
    delhi: "8-20 meters",
    "uttar-pradesh": "5-15 meters",
    "west-bengal": "3-12 meters",
  }

  const aquiferType = aquiferTypes[data.state] || "Mixed Aquifer System"
  const groundwaterDepth = groundwaterDepths[data.state] || "10-30 meters"

  const infiltrationRate = SOIL_INFILTRATION[data.soilType] || 8
  const rechargeRate = (annualCollection * 0.6) / (Number.parseFloat(data.availableOpenSpace) || 100) // 60% infiltration efficiency

  const environmentalImpact = `Potential to recharge ${Math.round(annualCollection * 0.6)} liters annually, contributing to local groundwater sustainability and reducing surface runoff.`

  return {
    aquiferType,
    groundwaterDepth,
    rechargeRate: Math.round(rechargeRate),
    environmentalImpact,
  }
}

function calculateCosts(
  data: AssessmentData,
  roofArea: number,
  openSpace: number,
  monthlyBill: number,
): CalculationResults["costEstimate"] {
  const baseRoofCost = roofArea * 50 // ₹50 per sq ft for basic setup
  const basePitCost = openSpace > 200 ? 25000 : 0 // Recharge pit cost
  const baseTankCost = getDwellerCount(data.numberOfDwellers) * 8000 // Storage tank cost

  const basic = {
    min: Math.round((baseRoofCost + basePitCost) * 0.8),
    max: Math.round((baseRoofCost + basePitCost) * 1.2),
  }

  const standard = {
    min: Math.round((baseRoofCost + basePitCost + baseTankCost) * 1.2),
    max: Math.round((baseRoofCost + basePitCost + baseTankCost) * 1.6),
  }

  const premium = {
    min: Math.round((baseRoofCost + basePitCost + baseTankCost) * 1.8),
    max: Math.round((baseRoofCost + basePitCost + baseTankCost) * 2.5),
  }

  // Calculate payback period based on water bill savings
  const annualSavings = monthlyBill * 12 * 0.3 // Assume 30% savings
  const averageCost = (standard.min + standard.max) / 2
  const paybackPeriod = annualSavings > 0 ? averageCost / annualSavings : 10

  return {
    basic,
    standard,
    premium,
    paybackPeriod: Math.round(paybackPeriod * 10) / 10,
  }
}

function generateTechnicalSpecs(
  data: AssessmentData,
  roofArea: number,
  annualCollection: number,
): CalculationResults["technicalSpecs"] {
  const filterLayers = ["Coarse Gravel (40-60mm)", "Medium Gravel (20-40mm)", "Coarse Sand", "Fine Sand"]

  if (data.soilType === "clay") {
    filterLayers.push("Activated Carbon Layer")
  }

  const pipeSize = roofArea > 1500 ? "6 inch (150mm)" : roofArea > 1000 ? "4 inch (100mm)" : "3 inch (75mm)"

  const storageOptions = ["Underground Sump Tank", "Overhead Storage Tank", "Modular Plastic Tanks"]

  if (annualCollection > 50000) {
    storageOptions.push("Ferro-cement Tank")
  }

  const maintenanceSchedule = [
    "Monthly: Clean roof gutters and first flush diverter",
    "Quarterly: Inspect and clean storage tanks",
    "Bi-annually: Check and maintain recharge structures",
    "Annually: Professional system inspection and filter replacement",
  ]

  return {
    filterLayers,
    pipeSize,
    storageOptions,
    maintenanceSchedule,
  }
}
