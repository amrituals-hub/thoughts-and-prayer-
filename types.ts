import { Type } from "@google/genai";

export interface PerspectiveResponse {
  /** The trivial complaint echoed back */
  complaint: string;
  /** A brutal contrast event (historical, global, or cosmic) */
  contrast: string;
  /** A toxic positivity conclusion */
  conclusion: string;
  /** A numerical score of how insignificant the problem is (0-100, usually near 0) */
  significanceScore: number;
  /** The scale of the contrast (e.g., "Planetary", "Individual Tragedy", "Cosmic") */
  scale: string;
  /** Data for bar charts comparing user to global suffering */
  comparisonStats: { label: string; value: number }[];
  /** How privileged the user is compared to the world (0-100) */
  privilegePercentage: number;
}

export enum AppState {
  IDLE,
  THINKING,
  ENLIGHTENED,
  ERROR
}

export const PERSPECTIVE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    contrast: {
      type: Type.STRING,
      description: "A description of a terrible historical event, current tragedy, or cosmic fact that dwarfs the user's problem.",
    },
    conclusion: {
      type: Type.STRING,
      description: "A short, sharp, toxic positivity statement telling the user to smile or else.",
    },
    significanceScore: {
      type: Type.NUMBER,
      description: "A score from 0.00001 to 1 representing the significance of the user's problem compared to the contrast.",
    },
    scale: {
      type: Type.STRING,
      description: "The scope of the contrast (e.g. 'Global', 'Cosmic', 'Warzone', 'Famine').",
    },
    comparisonStats: {
      type: Type.ARRAY,
      description: "Three statistics to compare. Two must be huge numbers representing global suffering (e.g. 'People Starving': 800000000), one must be the user's problem with value 1.",
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          value: { type: Type.NUMBER }
        }
      }
    },
    privilegePercentage: {
      type: Type.NUMBER,
      description: "A percentage (0-100) indicating how lucky the user is compared to the rest of humanity (should be high, e.g. 95+)."
    }
  },
  required: ["contrast", "conclusion", "significanceScore", "scale", "comparisonStats", "privilegePercentage"],
};