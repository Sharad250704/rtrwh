"use client";

import { useState, useCallback } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RoofAreaLeaflet from "@/components/RoofAreaLeaflet";
import { Calculator, Droplets, MapPin } from "lucide-react";

export default function WaterHarvestingCalculator() {
  const [manualArea, setManualArea] = useState<number>(0);
  const [mapArea, setMapArea] = useState<number>(0);
  const [rainfall, setRainfall] = useState<number>(800); // Default annual rainfall in mm
  const [efficiency, setEfficiency] = useState<number>(0.8); // Collection efficiency (80%)
  
  // Stable callback for map area calculation
  const handleMapAreaCalculated = useCallback((area: number) => {
    setMapArea(area);
  }, []);
  
  // Calculate harvestable water
  const calculateWater = (area: number) => {
    if (!area || !rainfall) return 0;
    // Formula: Area (m²) × Rainfall (mm) × Efficiency × 0.001 (to convert to liters)
    return area * rainfall * efficiency * 0.001;
  };

  const activeArea = mapArea > 0 ? mapArea : manualArea;
  const harvestableWater = calculateWater(activeArea);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Rainwater Harvesting Calculator</h1>
        <p className="text-gray-600">Calculate your roof area and estimate harvestable rainwater</p>
      </div>

      <Tabs defaultValue="map" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="map" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Map Area Selection
          </TabsTrigger>
          <TabsTrigger value="manual" className="flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            Manual Input
          </TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Interactive Roof Area Measurement
              </CardTitle>
              <CardDescription>
                Use the satellite map to precisely measure your roof area by drawing a polygon
              </CardDescription>
            </CardHeader>
            <div className="p-6">
              <div className="mb-4">
                <RoofAreaLeaflet onAreaCalculated={handleMapAreaCalculated} />
              </div>
              {mapArea > 0 && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-800 font-semibold">
                    ✅ Measured Roof Area: {mapArea.toFixed(2)} m²
                  </p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="manual" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Manual Roof Area Input
              </CardTitle>
              <CardDescription>
                Enter your roof dimensions manually if you know the measurements
              </CardDescription>
            </CardHeader>
            <div className="p-6 space-y-4">
              <div>
                <Label htmlFor="area">Roof Area (m²)</Label>
                <Input
                  id="area"
                  type="number"
                  value={manualArea}
                  onChange={(e) => setManualArea(Number(e.target.value))}
                  placeholder="Enter roof area in square meters"
                  className="mt-1"
                />
              </div>
              {manualArea > 0 && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-blue-800 font-semibold">
                    📐 Manual Roof Area: {manualArea.toFixed(2)} m²
                  </p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Rainfall and Efficiency Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="w-5 h-5" />
            Rainfall Parameters
          </CardTitle>
          <CardDescription>
            Adjust rainfall and collection efficiency for accurate calculations
          </CardDescription>
        </CardHeader>
        <div className="p-6 grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="rainfall">Annual Rainfall (mm)</Label>
            <Input
              id="rainfall"
              type="number"
              value={rainfall}
              onChange={(e) => setRainfall(Number(e.target.value))}
              placeholder="Annual rainfall in mm"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="efficiency">Collection Efficiency (%)</Label>
            <Input
              id="efficiency"
              type="number"
              value={efficiency * 100}
              onChange={(e) => setEfficiency(Number(e.target.value) / 100)}
              placeholder="Collection efficiency percentage"
              className="mt-1"
              min="0"
              max="100"
            />
          </div>
        </div>
      </Card>

      {/* Results */}
      {activeArea > 0 && (
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="text-2xl text-blue-800">Calculation Results</CardTitle>
          </CardHeader>
          <div className="p-6 space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-2xl font-bold text-blue-600">{activeArea.toFixed(2)} m²</div>
                <div className="text-sm text-gray-600">Roof Area</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-2xl font-bold text-green-600">{harvestableWater.toFixed(0)} L</div>
                <div className="text-sm text-gray-600">Annual Harvestable Water</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-2xl font-bold text-purple-600">{(harvestableWater / 365).toFixed(1)} L</div>
                <div className="text-sm text-gray-600">Daily Average</div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-100 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Calculation Formula:</h3>
              <p className="text-blue-700 text-sm">
                Harvestable Water = Roof Area × Annual Rainfall × Collection Efficiency
              </p>
              <p className="text-blue-700 text-sm mt-1">
                {activeArea.toFixed(2)} m² × {rainfall} mm × {(efficiency * 100)}% = {harvestableWater.toFixed(0)} liters/year
              </p>
            </div>

            <div className="mt-4 p-4 bg-green-100 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Environmental Impact:</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• Reduces dependency on municipal water supply</li>
                <li>• Helps recharge groundwater levels</li>
                <li>• Reduces stormwater runoff and flooding</li>
                <li>• Saves approximately ₹{(harvestableWater * 0.02).toFixed(0)} annually (at ₹2/liter)</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}