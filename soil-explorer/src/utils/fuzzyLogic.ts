/**
 * Scientific Fuzzy Logic Engine for Crop Recommendation
 * Based on research parameters: Soil Type, Nutrients (N,P,K), pH, and Climate.
 */

export type SoilType = 'Alluvial_Soil' | 'Arid_Soil' | 'Black_Soil' | 'Laterite_Soil' | 'Mountain_Soil' | 'Red_Soil' | 'Yellow_Soil';

export interface EnvironmentalData {
  soilType: SoilType;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  rainfall: number;
}

export interface Recommendation {
  crop: string;
  confidence: number;
  reason: string;
}

const cropData: Record<string, { soils: SoilType[], phRange: [number, number], tempRange: [number, number], rainRange: [number, number] }> = {
  'Rice': {
    soils: ['Alluvial_Soil', 'Black_Soil'],
    phRange: [5.5, 7.5],
    tempRange: [20, 35],
    rainRange: [1500, 2500]
  },
  'Wheat': {
    soils: ['Alluvial_Soil', 'Black_Soil', 'Red_Soil'],
    phRange: [6.0, 7.5],
    tempRange: [10, 25],
    rainRange: [750, 1000]
  },
  'Cotton': {
    soils: ['Black_Soil', 'Alluvial_Soil'],
    phRange: [6.0, 8.0],
    tempRange: [25, 35],
    rainRange: [500, 1000]
  },
  'Tea': {
    soils: ['Mountain_Soil', 'Laterite_Soil'],
    phRange: [4.5, 5.5],
    tempRange: [15, 30],
    rainRange: [2000, 3000]
  },
  'Coffee': {
    soils: ['Laterite_Soil', 'Mountain_Soil'],
    phRange: [6.0, 6.5],
    tempRange: [15, 25],
    rainRange: [1500, 2500]
  },
  'Millets': {
    soils: ['Arid_Soil', 'Red_Soil'],
    phRange: [5.0, 8.0],
    tempRange: [25, 40],
    rainRange: [200, 500]
  },
  'Pulses': {
    soils: ['Red_Soil', 'Yellow_Soil', 'Alluvial_Soil'],
    phRange: [6.0, 7.5],
    tempRange: [20, 30],
    rainRange: [600, 1000]
  }
};

export const getRecommendations = (data: EnvironmentalData): Recommendation[] => {
  const results: Recommendation[] = [];

  for (const [crop, requirements] of Object.entries(cropData)) {
    let score = 0;
    let reasons: string[] = [];

    // Soil Matching (Highest weight)
    if (requirements.soils.includes(data.soilType)) {
      score += 40;
    } else {
      continue; // Basic requirement not met
    }

    // pH Matching
    if (data.ph >= requirements.phRange[0] && data.ph <= requirements.phRange[1]) {
      score += 20;
    } else {
      const diff = Math.min(Math.abs(data.ph - requirements.phRange[0]), Math.abs(data.ph - requirements.phRange[1]));
      score += Math.max(0, 20 - diff * 10);
      reasons.push(data.ph < requirements.phRange[0] ? 'pH is slightly too acidic' : 'pH is slightly too alkaline');
    }

    // Temp Matching
    if (data.temperature >= requirements.tempRange[0] && data.temperature <= requirements.tempRange[1]) {
      score += 20;
    } else {
      score += 10;
      reasons.push('Temperature is not optimal');
    }

    // Rainfall Matching
    if (data.rainfall >= requirements.rainRange[0] && data.rainfall <= requirements.rainRange[1]) {
      score += 20;
    } else {
      score += 5;
      reasons.push('Irrigation may be required');
    }

    if (score > 50) {
      results.push({
        crop,
        confidence: score,
        reason: reasons.length > 0 ? reasons.join(', ') : 'Optimal conditions detected'
      });
    }
  }

  return results.sort((a, b) => b.confidence - a.confidence);
};
