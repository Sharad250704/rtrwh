"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

interface RoofAreaLeafletProps {
  onAreaCalculated?: (area: number) => void;
}

// Dynamic import to prevent SSR issues
const DynamicLeafletMap = dynamic(() => import("@/components/LeafletMapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-gray-100 rounded-xl flex items-center justify-center">
      <div className="text-gray-600">Loading map...</div>
    </div>
  ),
}) as React.ComponentType<RoofAreaLeafletProps>;

export default function RoofAreaLeaflet({ onAreaCalculated }: RoofAreaLeafletProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-[500px] bg-gray-100 rounded-xl flex items-center justify-center">
        <div className="text-gray-600">Loading map...</div>
      </div>
    );
  }

  return <DynamicLeafletMap onAreaCalculated={onAreaCalculated} />;
}
