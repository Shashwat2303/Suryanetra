export interface SolarWeatherSummary {
  zone: 'GREEN' | 'YELLOW' | 'RED';
  sss: number; // Solar Disturbance Stress Score (0-100)
  cme_probability: number; // 0.0 to 1.0
  solar_wind_speed: string;
  solar_wind_density: string;
  proton_flux_pfu: string;
  xray_flux_wm2: string;
  bz_imf: string;
  magnetogram_index: string;
}

export interface PhysicsMetrics {
  magnetic_stress_index: number; // 0-100
  surface_density_imbalance: string;
  flare_energy_potential: string;
  shock_front_vector: string;
}

export interface DirectionalData {
  earth_relative_angle: number; // 0 is direct hit
  impact_cone_width: number;
  is_earth_facing: boolean;
}

export interface MLForecast {
  sss_pred: number;
  cme_pred: number;
  zone_pred: 'GREEN' | 'YELLOW' | 'RED';
  confidence: number;
  learning_status: string;
  impact_eta: string;
}

export interface SolarHeatmapPoint {
  id: string;
  latitude: number;
  longitude: number;
  intensity: number;
  region_label: string;
  is_source: boolean;
}

export interface SectorAdvisory {
  sector: 'Satellites' | 'Power Grids' | 'Communication Networks' | 'Aviation';
  status: 'Normal' | 'Warning' | 'Critical';
  action_protocol: string;
  details: string;
}

export interface TimeSeriesPoint {
  time: string; // HH:MM
  solar_wind: number; // km/s
  proton_flux: number; // pfu
  magnetic_flux: number; // nT
}

export interface EventLog {
  timestamp: string;
  event: string;
  magnitude: string;
  outcome: string;
  deviation: string;
}

export interface SuryanetraResponse {
  timestamp: string;
  solar_weather_summary: SolarWeatherSummary;
  physics_metrics: PhysicsMetrics;
  directional_data: DirectionalData;
  ml_forecast_next_12h: MLForecast;
  solar_heatmap: SolarHeatmapPoint[];
  sector_advisories: SectorAdvisory[];
  recent_event_log: EventLog[];
  history_trace: TimeSeriesPoint[]; // New: For charts
  technical_analysis: string;
}

export interface AnalysisState {
  status: 'idle' | 'connecting' | 'processing' | 'complete' | 'error';
  data: SuryanetraResponse | null;
  error: string | null;
}