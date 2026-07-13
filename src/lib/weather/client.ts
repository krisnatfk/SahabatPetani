import { WeatherData, WeatherForecast } from '@/types'

const WEATHER_API_KEY = process.env.WEATHER_API_KEY
const WEATHER_API_URL = process.env.NEXT_PUBLIC_WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5'

if (!WEATHER_API_KEY) {
  console.warn('WEATHER_API_KEY is not set in environment variables')
}

export async function getWeatherByLocation(lat: number, lon: number): Promise<WeatherData | null> {
  if (!WEATHER_API_KEY) {
    return null
  }

  try {
    const response = await fetch(
      `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric&lang=id`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch weather data')
    }

    const data = await response.json()

    return {
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      rainfall: data.rain?.['1h'] || 0,
      rain_probability: data.clouds?.all || 0,
      wind_speed: data.wind?.speed || 0,
      weather_condition: data.weather[0]?.description || 'Tidak diketahui',
      forecast: [],
    }
  } catch (error) {
    console.error('Weather API error:', error)
    return null
  }
}

export async function getWeatherByCity(city: string, province?: string): Promise<WeatherData | null> {
  if (!WEATHER_API_KEY) {
    return null
  }

  try {
    const query = province ? `${city},${province},ID` : `${city},ID`
    const response = await fetch(
      `${WEATHER_API_URL}/weather?q=${encodeURIComponent(query)}&appid=${WEATHER_API_KEY}&units=metric&lang=id`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch weather data')
    }

    const data = await response.json()

    return {
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      rainfall: data.rain?.['1h'] || 0,
      rain_probability: data.clouds?.all || 0,
      wind_speed: data.wind?.speed || 0,
      weather_condition: data.weather[0]?.description || 'Tidak diketahui',
      forecast: [],
    }
  } catch (error) {
    console.error('Weather API error:', error)
    return null
  }
}

export async function getWeatherForecast(lat: number, lon: number): Promise<WeatherForecast[]> {
  if (!WEATHER_API_KEY) {
    return []
  }

  try {
    const response = await fetch(
      `${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric&lang=id`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch forecast data')
    }

    const data = await response.json()

    const dailyForecasts = new Map<string, any>()

    data.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000).toISOString().split('T')[0]

      if (!dailyForecasts.has(date)) {
        dailyForecasts.set(date, {
          date,
          temp_min: item.main.temp_min,
          temp_max: item.main.temp_max,
          rainfall: item.rain?.['3h'] || 0,
          weather_condition: item.weather[0]?.description || 'Tidak diketahui',
        })
      } else {
        const existing = dailyForecasts.get(date)
        existing.temp_min = Math.min(existing.temp_min, item.main.temp_min)
        existing.temp_max = Math.max(existing.temp_max, item.main.temp_max)
        existing.rainfall += item.rain?.['3h'] || 0
      }
    })

    return Array.from(dailyForecasts.values()).slice(0, 7).map((forecast) => ({
      date: forecast.date,
      temp_min: Math.round(forecast.temp_min),
      temp_max: Math.round(forecast.temp_max),
      rainfall: Math.round(forecast.rainfall * 10) / 10,
      weather_condition: forecast.weather_condition,
    }))
  } catch (error) {
    console.error('Weather forecast error:', error)
    return []
  }
}
