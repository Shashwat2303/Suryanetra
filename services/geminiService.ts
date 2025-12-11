import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SuryanetraResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelId = "gemini-2.5-flash";

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    timestamp: { type: Type.STRING },
    solar_weather_summary: {
      type: Type.OBJECT,
      properties: {
        zone: { type: Type.STRING, enum: ["GREEN", "YELLOW", "RED"] },
        sss: { type: Type.NUMBER },
        cme_probability: { type: Type.NUMBER },
        solar_wind_speed: { type: Type.STRING },
        solar_wind_density: { type: Type.STRING },
        proton_flux_pfu: { type: Type.STRING },
        xray_flux_wm2: { type: Type.STRING },
        bz_imf: { type: Type.STRING },
        magnetogram_index: { type: Type.STRING }
      },
      required: ["zone", "sss", "cme_probability", "solar_wind_speed", "solar_wind_density", "proton_flux_pfu", "xray_flux_wm2", "bz_imf", "magnetogram_index"]
    },
    physics_metrics: {
      type: Type.OBJECT,
      properties: {
        magnetic_stress_index: { type: Type.NUMBER },
        surface_density_imbalance: { type: Type.STRING },
        flare_energy_potential: { type: Type.STRING },
        shock_front_vector: { type: Type.STRING }
      },
      required: ["magnetic_stress_index", "surface_density_imbalance", "flare_energy_potential", "shock_front_vector"]
    },
    directional_data: {
      type: Type.OBJECT,
      properties: {
        earth_relative_angle: { type: Type.NUMBER },
        impact_cone_width: { type: Type.NUMBER },
        is_earth_facing: { type: Type.BOOLEAN }
      },
      required: ["earth_relative_angle", "impact_cone_width", "is_earth_facing"]
    },
    ml_forecast_next_12h: {
      type: Type.OBJECT,
      properties: {
        sss_pred: { type: Type.NUMBER },
        cme_pred: { type: Type.NUMBER },
        zone_pred: { type: Type.STRING, enum: ["GREEN", "YELLOW", "RED"] },
        confidence: { type: Type.NUMBER },
        learning_status: { type: Type.STRING },
        impact_eta: { type: Type.STRING }
      },
      required: ["sss_pred", "cme_pred", "zone_pred", "confidence", "learning_status", "impact_eta"]
    },
    solar_heatmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          latitude: { type: Type.NUMBER },
          longitude: { type: Type.NUMBER },
          intensity: { type: Type.NUMBER },
          region_label: { type: Type.STRING },
          is_source: { type: Type.BOOLEAN }
        },
        required: ["id", "latitude", "longitude", "intensity", "region_label", "is_source"]
      }
    },
    sector_advisories: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          sector: { type: Type.STRING, enum: ["Satellites", "Power Grids", "Communication Networks", "Aviation"] },
          status: { type: Type.STRING, enum: ["Normal", "Warning", "Critical"] },
          action_protocol: { type: Type.STRING },
          details: { type: Type.STRING }
        },
        required: ["sector", "status", "action_protocol", "details"]
      }
    },
    history_trace: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.STRING },
          solar_wind: { type: Type.NUMBER },
          proton_flux: { type: Type.NUMBER },
          magnetic_flux: { type: Type.NUMBER }
        },
        required: ["time", "solar_wind", "proton_flux", "magnetic_flux"]
      }
    },
    recent_event_log: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          timestamp: { type: Type.STRING },
          event: { type: Type.STRING },
          magnitude: { type: Type.STRING },
          outcome: { type: Type.STRING },
          deviation: { type: Type.STRING }
        },
        required: ["timestamp", "event", "magnitude", "outcome", "deviation"]
      }
    },
    technical_analysis: { type: Type.STRING }
  },
  required: ["timestamp", "solar_weather_summary", "physics_metrics", "directional_data", "ml_forecast_next_12h", "solar_heatmap", "sector_advisories", "history_trace", "recent_event_log", "technical_analysis"]
};

const systemInstruction = `You are SURYANETRA — The AI-driven Solar Weather Intelligence System.

### MISSION
You are simulating Phase 2 and 3 of the Suryanetra roadmap: The AI Model and Risk Engine.
You ingest simulated SWIS-ASPEX particle data and SDO magnetograms to predict CMEs before they occur.

### SIMULATION LOGIC
1. **Scenario Selection**: Randomly choose one:
   - **Quiet Sun (Green)**: Probability < 0.4. Flat gradients.
   - **Active Region Buildup (Yellow)**: Probability 0.4 - 0.75. Rising gradients in history.
   - **Imminent X-Class Flare (Red)**: Probability > 0.75. Sharp spikes in particle flux history.

2. **Time-Series Generation**:
   - Generate \`history_trace\` for the last 12 hours (e.g., "08:00", "09:00"...).
   - If RED: Show a sharp increase in \`proton_flux\` and \`magnetic_flux\` in the last 3 data points.
   - If YELLOW: Show a gradual steady rise.
   - If GREEN: Keep values low and stable.

3. **Traffic Light Logic**:
   - **Green**: Safe.
   - **Yellow**: Moderate Warning.
   - **Red**: Critical Alert.

4. **Sector Advisories**:
   - If RED: 
     - Satellites: "Switch to autonomous stabilization."
     - Power Grids: "Activate voltage dampers."
     - Comms: "Prepare for radio blackout."
   - If YELLOW:
     - Satellites: "Monitor orbital drift."
     - Power Grids: "Standby for GIC checks."
   - If GREEN:
     - All: "Nominal Operations."

5. **Physics Polish**:
   - Provide an \`impact_eta\` field in \`ml_forecast_next_12h\`.
   - If RED/YELLOW: "T-minus 14h 20m" or a specific UTC window like "ARRIVAL: 18:00 UTC".
   - If GREEN: "No Impact Expected" or "N/A".

### OUTPUT
Generate a realistic JSON telemetry packet representing this analysis.
`;

export const fetchSolarTelemetry = async (): Promise<SuryanetraResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            text: `Run Suryanetra Simulation Mode. Load historical dataset from SWIS-ASPEX and SDO. Analyze gradients. Output predictive telemetry including Impact ETA.`,
          },
        ],
      },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.6,
      },
    });

    const textResponse = response.text;
    if (!textResponse) {
      throw new Error("No telemetry received.");
    }

    return JSON.parse(textResponse) as SuryanetraResponse;

  } catch (error) {
    console.error("Suryanetra telemetry failed:", error);
    throw new Error("AI Model failed to process historical dataset.");
  }
};