export async function MeteoData(city) {
    try {
        const responseVille = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`)
        if (!responseVille.ok) {
            throw new Error('Erreur lors du chargement du api de ville')
        }
        const dataVille = await responseVille.json()
        if (!dataVille.results || dataVille.results.length === 0) {
            throw new Error('ville introuvable')
        }
        let latitude = dataVille.results[0].latitude
        let longitude = dataVille.results[0].longitude

        const responseWea = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&forecast_days=7&timezone=auto`)
        if(!responseWea.ok){
            throw new Error('Erreur api meteo')         
        }
        const dataWeather = await responseWea.json()


        return { dataWeather, dataVille }

    }
    catch (error) {
        console.error(error)
        if(
            error.message === 'Erreur lors du chargement du api de ville' ||
            error.message === 'Erreur api meteo' ||
            error.message === 'ville introuvable'
        ){
            throw error
        }
        
            throw new  error('Erreur du reseau')
        
    }


}