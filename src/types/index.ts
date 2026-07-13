export interface User {
  id: string
  email: string
  name: string
  phone?: string
  avatar_url?: string
  province?: string
  city?: string
  district?: string
  farmer_group?: string
  user_type?: 'beginner' | 'experienced' | 'group' | 'extension' | 'student' | 'business'
  experience_years?: number
  created_at: string
  updated_at: string
}

export interface Farm {
  id: string
  user_id: string
  name: string
  location: string
  province: string
  city: string
  district: string
  latitude?: number
  longitude?: number
  area: number
  area_unit: 'ha' | 'm2'
  soil_type?: string
  water_source?: string
  irrigation_system?: string
  active_crop?: string
  planting_date?: string
  photo_url?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface Crop {
  id: string
  name: string
  category: 'padi' | 'jagung' | 'sayuran' | 'buah' | 'kacang' | 'umbi' | 'other'
  varieties: string[]
  ideal_temp_min: number
  ideal_temp_max: number
  ideal_rainfall_min: number
  ideal_rainfall_max: number
  harvest_duration_days: number
  difficulty: 'mudah' | 'sedang' | 'sulit'
  created_at: string
}

export interface HarvestPrediction {
  id: string
  user_id: string
  farm_id?: string
  crop_name: string
  crop_variety?: string
  area: number
  area_unit: string
  planting_date: string
  crop_age_days: number
  soil_type?: string
  irrigation_system?: string
  predicted_harvest_date: string
  predicted_yield: number
  yield_unit: string
  confidence_level: number
  supporting_factors: string[]
  risk_factors: string[]
  recommendations: string[]
  weather_data: any
  ai_analysis: string
  created_at: string
}

export interface CropRecommendation {
  id: string
  user_id: string
  location: string
  province: string
  city: string
  district: string
  area: number
  soil_type?: string
  elevation?: number
  water_availability?: string
  budget?: number
  recommendations: CropRecommendationItem[]
  weather_data: any
  ai_analysis: string
  created_at: string
}

export interface CropRecommendationItem {
  crop_name: string
  suitability_score: number
  reasons: string[]
  ideal_temperature: string
  ideal_rainfall: string
  water_requirement: string
  harvest_duration: string
  estimated_capital: string
  profit_potential: string
  main_risks: string[]
  planting_recommendation: string
}

export interface Disease Analysis {
  id: string
  user_id: string
  image_url: string
  crop_name: string
  plant_part: 'daun' | 'batang' | 'buah' | 'akar' | 'bunga'
  crop_age_days?: number
  symptom_duration?: string
  location?: string
  detected_symptoms: string[]
  possible_disease: string
  alternative_diagnoses: string[]
  confidence_level: number
  severity: 'ringan' | 'sedang' | 'berat'
  possible_causes: string[]
  initial_actions: string[]
  organic_treatment: string[]
  general_treatment: string[]
  prevention: string[]
  monitoring_schedule: string[]
  expert_consultation_required: boolean
  ai_analysis: string
  created_at: string
}

export interface MarketPrice {
  id: string
  commodity_name: string
  category: string
  price: number
  price_unit: string
  previous_price?: number
  price_change?: number
  price_change_percentage?: number
  highest_price?: number
  lowest_price?: number
  market_name: string
  province: string
  city: string
  date: string
  source: string
  created_at: string
}

export interface BusinessCalculation {
  id: string
  user_id: string
  crop_name: string
  area: number
  area_unit: string
  seed_cost: number
  fertilizer_cost: number
  pesticide_cost: number
  labor_cost: number
  land_rent_cost: number
  equipment_cost: number
  irrigation_cost: number
  transport_cost: number
  packaging_cost: number
  storage_cost: number
  other_costs: number
  harvest_amount: number
  harvest_unit: string
  selling_price: number
  damaged_amount: number
  self_consumption: number
  additional_income: number
  total_production_cost: number
  cost_per_unit: number
  gross_revenue: number
  net_revenue: number
  profit: number
  loss: number
  profit_margin: number
  break_even_point: number
  roi: number
  minimum_selling_price: number
  minimum_harvest_amount: number
  created_at: string
  updated_at: string
}

export interface CalendarEvent {
  id: string
  user_id: string
  farm_id?: string
  title: string
  crop_name?: string
  category: 'persiapan' | 'penanaman' | 'perawatan' | 'pemupukan' | 'penyemprotan' | 'panen' | 'pascapanen' | 'other'
  date: string
  time?: string
  priority: 'rendah' | 'sedang' | 'tinggi'
  notes?: string
  recurring?: 'daily' | 'weekly' | 'monthly' | 'none'
  reminder_enabled: boolean
  reminder_before_minutes?: number
  status: 'pending' | 'completed' | 'cancelled'
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: 'weather' | 'price' | 'calendar' | 'analysis' | 'system'
  related_id?: string
  related_type?: string
  read: boolean
  created_at: string
}

export interface EducationVideo {
  id: string
  title: string
  description: string
  youtube_id: string
  thumbnail_url: string
  channel_name: string
  duration: string
  category: string
  difficulty: 'pemula' | 'menengah' | 'lanjut'
  tags: string[]
  view_count?: number
  created_at: string
}

export interface WeatherData {
  temperature: number
  humidity: number
  rainfall: number
  rain_probability: number
  wind_speed: number
  weather_condition: string
  forecast: WeatherForecast[]
}

export interface WeatherForecast {
  date: string
  temp_min: number
  temp_max: number
  rainfall: number
  weather_condition: string
}

export interface ChatMessage {
  id: string
  session_id: string
  user_id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}
