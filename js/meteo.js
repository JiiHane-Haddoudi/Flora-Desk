import { MeteoData } from "./meteoAPI.js";
import { getIconWeather } from "./icons.js";
const loading = document.querySelector('#loading')
const btnSVille = document.querySelector('#btn-search-ville')
const inputVille = document.querySelector('#inputVille')
async function afficherMeteo(city){
const {dataWeather, dataVille} = await MeteoData(city)

const temperature = dataWeather.current.temperature_2m
const precipitation = dataWeather.current.precipitation
const windConseil = dataWeather.current.wind_speed_10m
const conseil = getWeatherAdvice(temperature, precipitation, windConseil)


conseilsJour(conseil)
const villeContainer = document.querySelector('#ville')
const degreCel = document.querySelector('#degreCel')
const daysContainer = document.querySelector('#days')
const regionContainer = document.querySelector('#region')


let ville = dataVille.results[0].name
let region = dataVille.results[0].admin1
let Degree = dataWeather.current.temperature_2m
let daysMax = dataWeather.daily.temperature_2m_max
let daysMin = dataWeather.daily.temperature_2m_min
let todayTemperature = dataWeather.hourly.temperature_2m

let apparentTemperature = dataWeather.current.apparent_temperature
let windSpeed = dataWeather.current.wind_speed_10m
let windDirectionD = dataWeather.current.wind_direction_10m
let weatherCode = dataWeather.hourly.weather_code
let weatherCodeD = dataWeather.daily.weather_code

let chanceOfRain = dataWeather.current.precipitation
degreCel.textContent = `${Degree} °C`

villeContainer.textContent = `${ville} `
regionContainer.textContent = `${region}`

const max1 = document.querySelector('#max1').textContent = `${daysMax[0]}°`
const max2 = document.querySelector('#max2').textContent = `${daysMax[1]}°`
const max3 = document.querySelector('#max3').textContent = `${daysMax[2]}°`
const max4 = document.querySelector('#max4').textContent = `${daysMax[3]}°`
const max5 = document.querySelector('#max5').textContent = `${daysMax[4]}°`
const max6 = document.querySelector('#max6').textContent = `${daysMax[5]}°`
const max7 = document.querySelector('#max7').textContent = `${daysMax[6]}°`

const min1 = document.querySelector('#min1').textContent = `${daysMin[0]}°`
const min2 = document.querySelector('#min2').textContent = `${daysMin[1]}°`
const min3 = document.querySelector('#min3').textContent = `${daysMin[2]}°`
const min4 = document.querySelector('#min4').textContent = `${daysMin[3]}°`
const min5 = document.querySelector('#min5').textContent = `${daysMin[4]}°`
const min6 = document.querySelector('#min6').textContent = `${daysMin[5]}°`
const min7 = document.querySelector('#min7').textContent = `${daysMin[6]}°`

const Degre1 = document.querySelector('#Degre1').textContent = `${todayTemperature[0]}°`
const Degreé = document.querySelector('#Degre2').textContent = `${todayTemperature[4]}°`
const Degre3 = document.querySelector('#Degre3').textContent = `${todayTemperature[12]}°`
const Degre4 = document.querySelector('#Degre4').textContent = `${todayTemperature[16]}°`
const Degre5 = document.querySelector('#Degre5').textContent = `${todayTemperature[20]}°`
const Degre6 = document.querySelector('#Degre6').textContent = `${todayTemperature[24]}°`

const codeh1 = weatherCode[0]
const codeh2 = weatherCode[4]
const codeh3 = weatherCode[12]
const codeh4 = weatherCode[16]
const codeh5 = weatherCode[20]
const codeh6 = weatherCode[24]

const codeD1 = weatherCodeD[0]
const codeD2 = weatherCodeD[1]
const codeD3 = weatherCodeD[2]
const codeD4 = weatherCodeD[3]
const codeD5 = weatherCodeD[4]
const codeD6 = weatherCodeD[5]
const codeD7 = weatherCodeD[6]

const icon1 = document.querySelector('#icon1').innerHTML = `${getIconWeather(codeh1)}`
const icon2 = document.querySelector('#icon2').innerHTML = `${getIconWeather(codeh2)}`
const icon3 = document.querySelector('#icon3').innerHTML = `${getIconWeather(codeh3)}`
const icon4 = document.querySelector('#icon4').innerHTML = `${getIconWeather(codeh4)}`
const icon5 = document.querySelector('#icon5').innerHTML = `${getIconWeather(codeh5)}`
const icon6 = document.querySelector('#icon6').innerHTML = `${getIconWeather(codeh6)}`

const iconD1 = document.querySelector('#iconD1').innerHTML = `${getIconWeather(codeD1)}`
const iconD2 = document.querySelector('#iconD2').innerHTML = `${getIconWeather(codeD2)}`
const iconD3 = document.querySelector('#iconD3').innerHTML = `${getIconWeather(codeD3)}`
const iconD4 = document.querySelector('#iconD4').innerHTML = `${getIconWeather(codeD4)}`
const iconD5 = document.querySelector('#iconD5').innerHTML = `${getIconWeather(codeD5)}`
const iconD6 = document.querySelector('#iconD6').innerHTML = `${getIconWeather(codeD6)}`
const iconD7 = document.querySelector('#iconD7').innerHTML = `${getIconWeather(codeD7)}`

const realFeel = document.querySelector('#realFeel').textContent = `${apparentTemperature} °C`
const wind = document.querySelector('#wind').textContent = `${windSpeed} km/h`
const chanceRain = document.querySelector('#chanceRain').textContent = `${chanceOfRain} %`
const windDirection = document.querySelector('#windDirection').textContent = `${windDirectionD}° `

console.log(dataWeather)

}
afficherMeteo('safi')

async function weather(){
    const searchVille = inputVille.value.trim()
    if(searchVille !== ''){
        loading.classList.remove('hidden')
        btnSVille.disabled = true
        try{
            await afficherMeteo(searchVille)
            loading.classList.add('hidden')

        }
        catch(error){
            console.error(error)
            if(error.message === 'ville introuvable'){
            loading.textContent = 'Ville introuvable'
            }
            else if (error.message === 'Erreur du reseau'){
                loading.textContent = 'probleme du reseau, verifiez votre connexion'
            }
            else{
                loading.textContent = 'Impossible de recuperer les donnees. Merci de ressayer'
            }
        }

        btnSVille.disabled = false

    }
    inputVille.value = ''

}

btnSVille.addEventListener('click', weather)
inputVille.addEventListener('keydown',(e)=>{
    if(e.key === 'Enter'){
        e.preventDefault()
        weather()
    }
})

function getWeatherAdvice(temperature, precipitation, wind) {

    if (precipitation > 0) {
        return "Risque de pluie : réduisez l'arrosage extérieur pour éviter l'excès d'eau.";
    }

    else if (temperature >= 35) {
        return "Forte chaleur : surveillez l'hydratation de vos plantes et arrosez-les tôt le matin.";
    }

    else if (temperature <= 5) {
        return "Température très basse : protégez vos plantes sensibles contre le froid.";
    }

    else if (wind >= 30) {
        return "Vent fort : protégez les plantes fragiles et évitez de les laisser exposées.";
    }

    else if (temperature >= 28) {
        return "Température élevée : vérifiez régulièrement l'humidité du sol.";
    }

    else {
        return "Conditions favorables : continuez votre entretien habituel et surveillez vos plantes.";
    }
}



function conseilsJour(conseil){
    const conseilsContainer= document.querySelector('#conseils')


    conseilsContainer.innerHTML = `

<!-- CONSEILS DU JOUR -->
<div class="bg-[#32B477] w-[400px]  rounded-2xl p-4 m-4 shadow-sm">
    <div class="flex items-center gap-3 divide-x divide-[#071D16]">
        <div>
            <h2 class=" font-extrabold  text-[#D6F7E8] mb-1">
                CONSEIL DU JOUR
            </h2>
            <span class=''><svg class ='w-[70px] h-[70px] m-4' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plant-pot preview-icon"><path d="M14 8.536V6a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V4a4 4 0 0 1-4 4 4 4 0 0 0-4 4 5 5 0 0 1-8-4 5 5 0 0 1 8 4c0 2 1 3 1 5"/><path d="m18 17-1.085 3.58A2 2 0 0 1 15 22H9.002a2 2 0 0 1-1.913-1.418L6 17"/><path d="M5 17h14"/></svg></span>
        </div>
        <div class="flex-1">
            <h3 class="text-[#D6F7E8] font-bold  ">
                Pour prendre soin de vos plantes
            </h3>

            <p id="weather-advice" class="text-[#173D30] text-base leading-relaxed">
                ${conseil}
            </p>
        </div>
    </div>

</div>
    `
}

conseilsJour()