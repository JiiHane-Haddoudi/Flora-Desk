async function MeteoData(city) {
    try{
        const responseVille = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`) 
        const dataVille = await responseVille.json()
        let latitude = dataVille.results[0].latitude
        let longitude = dataVille.results[0].longitude
        console.log(longitude)

        const responseWea = await fetch ( `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`)
        const dataWeather = await responseWea.json()
        console.log(dataWeather)
    }
    catch(error){
console.error('error')
    }
    

}


MeteoData("Safi")