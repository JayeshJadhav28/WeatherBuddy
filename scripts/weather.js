/**
 * Weather Service
 * Handles all weather data fetching and processing
 */

class WeatherService {
    constructor() {
        this.apiKey = this.getApiKey();
        this.baseUrl = 'https://weatherapi-com.p.rapidapi.com';
        this.rapidApiHost = 'weatherapi-com.p.rapidapi.com';
        
        // Weather condition to icon mapping
        this.iconMapping = {
            'sunny': 'fas fa-sun',
            'clear': 'fas fa-sun',
            'partly cloudy': 'fas fa-cloud-sun',
            'cloudy': 'fas fa-cloud',
            'overcast': 'fas fa-cloud',
            'mist': 'fas fa-smog',
            'fog': 'fas fa-smog',
            'freezing fog': 'fas fa-smog',
            'patchy rain possible': 'fas fa-cloud-rain',
            'patchy snow possible': 'fas fa-cloud-snow',
            'patchy sleet possible': 'fas fa-cloud-rain',
            'patchy freezing drizzle possible': 'fas fa-cloud-rain',
            'thundery outbreaks possible': 'fas fa-bolt',
            'blowing snow': 'fas fa-wind',
            'blizzard': 'fas fa-snowflake',
            'fog': 'fas fa-smog',
            'freezing fog': 'fas fa-smog',
            'patchy light drizzle': 'fas fa-cloud-drizzle',
            'light drizzle': 'fas fa-cloud-drizzle',
            'freezing drizzle': 'fas fa-cloud-rain',
            'heavy freezing drizzle': 'fas fa-cloud-rain',
            'patchy light rain': 'fas fa-cloud-rain',
            'light rain': 'fas fa-cloud-rain',
            'moderate rain at times': 'fas fa-cloud-rain',
            'moderate rain': 'fas fa-cloud-rain',
            'heavy rain at times': 'fas fa-cloud-showers-heavy',
            'heavy rain': 'fas fa-cloud-showers-heavy',
            'light freezing rain': 'fas fa-cloud-rain',
            'moderate or heavy freezing rain': 'fas fa-cloud-rain',
            'light sleet': 'fas fa-cloud-rain',
            'moderate or heavy sleet': 'fas fa-cloud-rain',
            'patchy light snow': 'fas fa-cloud-snow',
            'light snow': 'fas fa-cloud-snow',
            'patchy moderate snow': 'fas fa-cloud-snow',
            'moderate snow': 'fas fa-cloud-snow',
            'patchy heavy snow': 'fas fa-snowflake',
            'heavy snow': 'fas fa-snowflake',
            'ice pellets': 'fas fa-cloud-rain',
            'light rain shower': 'fas fa-cloud-sun-rain',
            'moderate or heavy rain shower': 'fas fa-cloud-showers-heavy',
            'torrential rain shower': 'fas fa-cloud-showers-heavy',
            'light sleet showers': 'fas fa-cloud-rain',
            'moderate or heavy sleet showers': 'fas fa-cloud-rain',
            'light snow showers': 'fas fa-cloud-snow',
            'moderate or heavy snow showers': 'fas fa-cloud-snow',
            'patchy light rain with thunder': 'fas fa-cloud-bolt',
            'moderate or heavy rain with thunder': 'fas fa-cloud-bolt',
            'patchy light snow with thunder': 'fas fa-cloud-bolt',
            'moderate or heavy snow with thunder': 'fas fa-cloud-bolt'
        };
    }

    /**
     * Get API key from environment or use fallback
     */
    getApiKey() {
        // In a real application, this would come from environment variables
        // For this demo, we'll use a placeholder that should be replaced
        return process?.env?.RAPIDAPI_KEY || 'YOUR_RAPIDAPI_KEY_HERE';
    }

    /**
     * Make API request with proper headers
     */
    async makeRequest(endpoint, params = {}) {
        const url = new URL(`${this.baseUrl}${endpoint}`);
        
        // Add common parameters
        params.key = this.apiKey;
        
        // Add parameters to URL
        Object.keys(params).forEach(key => {
            if (params[key] !== undefined && params[key] !== null) {
                url.searchParams.append(key, params[key]);
            }
        });

        const options = {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': this.apiKey,
                'X-RapidAPI-Host': this.rapidApiHost
            }
        };

        try {
            const response = await fetch(url, options);
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Invalid API key. Please check your RapidAPI key.');
                } else if (response.status === 403) {
                    throw new Error('API access forbidden. Please check your subscription.');
                } else if (response.status === 429) {
                    throw new Error('API rate limit exceeded. Please try again later.');
                } else if (response.status === 400) {
                    throw new Error('Invalid location. Please check the location name.');
                } else {
                    throw new Error(`API request failed with status ${response.status}`);
                }
            }

            const data = await response.json();
            return data;
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your internet connection.');
            }
            throw error;
        }
    }

    /**
     * Get weather data by city name
     */
    async getWeatherByCity(city) {
        try {
            const params = {
                q: city,
                days: 7,
                aqi: 'yes',
                alerts: 'yes'
            };

            const data = await this.makeRequest('/forecast.json', params);
            return this.processWeatherData(data);
        } catch (error) {
            console.error('Error fetching weather by city:', error);
            throw new Error(`Failed to get weather data for ${city}: ${error.message}`);
        }
    }

    /**
     * Get weather data by coordinates
     */
    async getWeatherByCoords(lat, lon) {
        try {
            const params = {
                q: `${lat},${lon}`,
                days: 7,
                aqi: 'yes',
                alerts: 'yes'
            };

            const data = await this.makeRequest('/forecast.json', params);
            return this.processWeatherData(data);
        } catch (error) {
            console.error('Error fetching weather by coordinates:', error);
            throw new Error(`Failed to get weather data for coordinates ${lat}, ${lon}: ${error.message}`);
        }
    }

    /**
     * Search for cities
     */
    async searchCities(query) {
        try {
            const params = {
                q: query
            };

            const data = await this.makeRequest('/search.json', params);
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error('Error searching cities:', error);
            return [];
        }
    }

    /**
     * Get current weather only
     */
    async getCurrentWeather(location) {
        try {
            const params = {
                q: location,
                aqi: 'yes'
            };

            const data = await this.makeRequest('/current.json', params);
            return data;
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw new Error(`Failed to get current weather for ${location}: ${error.message}`);
        }
    }

    /**
     * Get historical weather data
     */
    async getHistoricalWeather(location, date) {
        try {
            const params = {
                q: location,
                dt: date
            };

            const data = await this.makeRequest('/history.json', params);
            return data;
        } catch (error) {
            console.error('Error fetching historical weather:', error);
            throw new Error(`Failed to get historical weather for ${location}: ${error.message}`);
        }
    }

    /**
     * Get astronomy data
     */
    async getAstronomy(location, date) {
        try {
            const params = {
                q: location,
                dt: date || new Date().toISOString().split('T')[0]
            };

            const data = await this.makeRequest('/astronomy.json', params);
            return data;
        } catch (error) {
            console.error('Error fetching astronomy data:', error);
            throw new Error(`Failed to get astronomy data for ${location}: ${error.message}`);
        }
    }

    /**
     * Process and normalize weather data
     */
    processWeatherData(data) {
        try {
            // Validate required data structure
            if (!data.current || !data.location || !data.forecast) {
                throw new Error('Invalid weather data structure received from API');
            }

            // Add astronomy data from forecast if not available separately
            if (data.forecast.forecastday && data.forecast.forecastday[0]) {
                data.astronomy = {
                    astro: data.forecast.forecastday[0].astro
                };
            }

            // Process and enhance forecast data
            if (data.forecast.forecastday) {
                data.forecast.forecastday = data.forecast.forecastday.map(day => {
                    // Ensure all required fields exist
                    day.day = day.day || {};
                    day.astro = day.astro || {};
                    day.hour = day.hour || [];

                    // Add derived data
                    day.day.daily_chance_of_rain = day.day.daily_chance_of_rain || 0;
                    day.day.maxwind_kph = day.day.maxwind_kph || 0;

                    return day;
                });
            }

            // Add additional computed fields
            data.current.comfort_level = this.calculateComfortLevel(
                data.current.temp_c,
                data.current.humidity,
                data.current.wind_kph
            );

            data.current.weather_summary = this.generateWeatherSummary(data.current);

            return data;
        } catch (error) {
            console.error('Error processing weather data:', error);
            throw new Error('Failed to process weather data');
        }
    }

    /**
     * Get appropriate weather icon class for condition
     */
    getWeatherIcon(condition) {
        if (!condition) return 'fas fa-question';

        const conditionLower = condition.toLowerCase();
        
        // Direct match first
        if (this.iconMapping[conditionLower]) {
            return this.iconMapping[conditionLower];
        }

        // Partial matches
        if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
            return 'fas fa-bolt';
        }
        if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
            if (conditionLower.includes('heavy')) {
                return 'fas fa-cloud-showers-heavy';
            }
            return 'fas fa-cloud-rain';
        }
        if (conditionLower.includes('snow') || conditionLower.includes('blizzard')) {
            if (conditionLower.includes('heavy')) {
                return 'fas fa-snowflake';
            }
            return 'fas fa-cloud-snow';
        }
        if (conditionLower.includes('cloud') || conditionLower.includes('overcast')) {
            if (conditionLower.includes('partly')) {
                return 'fas fa-cloud-sun';
            }
            return 'fas fa-cloud';
        }
        if (conditionLower.includes('sun') || conditionLower.includes('clear')) {
            return 'fas fa-sun';
        }
        if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
            return 'fas fa-smog';
        }
        if (conditionLower.includes('wind')) {
            return 'fas fa-wind';
        }

        // Default fallback
        return 'fas fa-cloud';
    }

    /**
     * Calculate comfort level based on temperature, humidity, and wind
     */
    calculateComfortLevel(temp, humidity, windSpeed) {
        let comfort = 'moderate';
        
        // Temperature comfort (Celsius)
        if (temp >= 18 && temp <= 24) {
            comfort = 'comfortable';
        } else if (temp < 10 || temp > 30) {
            comfort = 'uncomfortable';
        }

        // Humidity adjustment
        if (humidity > 70) {
            comfort = comfort === 'comfortable' ? 'moderate' : 'uncomfortable';
        } else if (humidity < 30) {
            comfort = comfort === 'comfortable' ? 'moderate' : 'dry';
        }

        // Wind adjustment
        if (windSpeed > 25) {
            comfort = 'windy';
        }

        return comfort;
    }

    /**
     * Generate weather summary
     */
    generateWeatherSummary(current) {
        const temp = Math.round(current.temp_c);
        const condition = current.condition.text.toLowerCase();
        const humidity = current.humidity;
        const windSpeed = current.wind_kph;

        let summary = `It's ${temp}°C with ${condition}`;

        if (humidity > 70) {
            summary += ', feeling humid';
        } else if (humidity < 30) {
            summary += ', quite dry';
        }

        if (windSpeed > 20) {
            summary += ` and windy at ${windSpeed} km/h`;
        } else if (windSpeed > 10) {
            summary += ' with a gentle breeze';
        }

        return summary + '.';
    }

    /**
     * Get weather severity level
     */
    getWeatherSeverity(condition) {
        if (!condition) return 'normal';

        const conditionLower = condition.toLowerCase();
        
        if (conditionLower.includes('thunder') || 
            conditionLower.includes('storm') || 
            conditionLower.includes('tornado') ||
            conditionLower.includes('hurricane')) {
            return 'severe';
        }
        
        if (conditionLower.includes('heavy') || 
            conditionLower.includes('torrential') ||
            conditionLower.includes('blizzard')) {
            return 'high';
        }
        
        if (conditionLower.includes('moderate') ||
            conditionLower.includes('light rain') ||
            conditionLower.includes('light snow')) {
            return 'moderate';
        }
        
        return 'normal';
    }

    /**
     * Format temperature with unit
     */
    formatTemperature(temp, unit = 'celsius') {
        const value = Math.round(temp);
        const symbol = unit === 'celsius' ? '°C' : '°F';
        return `${value}${symbol}`;
    }

    /**
     * Convert temperature between units
     */
    convertTemperature(temp, fromUnit, toUnit) {
        if (fromUnit === toUnit) return temp;
        
        if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
            return (temp * 9/5) + 32;
        } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
            return (temp - 32) * 5/9;
        }
        
        return temp;
    }

    /**
     * Get weather alerts if available
     */
    getWeatherAlerts(data) {
        if (data.alerts && data.alerts.alert && data.alerts.alert.length > 0) {
            return data.alerts.alert.map(alert => ({
                title: alert.title,
                description: alert.desc,
                severity: alert.severity,
                areas: alert.areas,
                category: alert.category,
                certainty: alert.certainty,
                event: alert.event,
                note: alert.note,
                effective: alert.effective,
                expires: alert.expires
            }));
        }
        return [];
    }

    /**
     * Get air quality description
     */
    getAirQualityDescription(aqi) {
        if (!aqi) return 'N/A';
        
        if (aqi <= 50) return 'Good';
        if (aqi <= 100) return 'Moderate';
        if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
        if (aqi <= 200) return 'Unhealthy';
        if (aqi <= 300) return 'Very Unhealthy';
        return 'Hazardous';
    }

    /**
     * Get UV index description
     */
    getUVIndexDescription(uv) {
        if (!uv) return 'N/A';
        
        if (uv <= 2) return 'Low';
        if (uv <= 5) return 'Moderate';
        if (uv <= 7) return 'High';
        if (uv <= 10) return 'Very High';
        return 'Extreme';
    }

    /**
     * Cache weather data in localStorage
     */
    cacheWeatherData(key, data) {
        try {
            const cacheData = {
                data: data,
                timestamp: Date.now(),
                ttl: 10 * 60 * 1000 // 10 minutes
            };
            localStorage.setItem(`weather_${key}`, JSON.stringify(cacheData));
        } catch (error) {
            console.warn('Failed to cache weather data:', error);
        }
    }

    /**
     * Get cached weather data
     */
    getCachedWeatherData(key) {
        try {
            const cached = localStorage.getItem(`weather_${key}`);
            if (!cached) return null;

            const cacheData = JSON.parse(cached);
            const now = Date.now();

            if (now - cacheData.timestamp > cacheData.ttl) {
                localStorage.removeItem(`weather_${key}`);
                return null;
            }

            return cacheData.data;
        } catch (error) {
            console.warn('Failed to get cached weather data:', error);
            return null;
        }
    }

    /**
     * Clear all cached weather data
     */
    clearCache() {
        try {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith('weather_')) {
                    localStorage.removeItem(key);
                }
            });
        } catch (error) {
            console.warn('Failed to clear weather cache:', error);
        }
    }
}
