import { MeteoData } from "./meteoAPI.js";
let villeDefaut = 'safi'
const {dataWeather, dataVille} = await MeteoData(villeDefaut)


const searchVille = document.querySelector('#inputVille').value
const villeContainer = document.querySelector('#ville')
const degreCel = document.querySelector('#degreCel')
const daysContainer = document.querySelector('#days')
const regionContainer = document.querySelector('#region')

let ville = dataVille.results[0].name
let region = dataVille.results[0].admin1
let Degree = dataWeather.current.temperature_2m
let daysMax = dataWeather.daily.apparent_temperature_max
let daysMin = dataWeather.daily.apparent_temperature_min
let todayTemperature = dataWeather.hourly.temperature_2m

let apparentTemperature = dataWeather.current.apparent_temperature
let windSpeed = dataWeather.current.wind_speed_10m
let windDirectionD = dataWeather.current.wind_direction_10m

let chanceOfRain = dataWeather.current.precipitation
console.log(dataWeather)
console.log(region)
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

const realFeel = document.querySelector('#realFeel').textContent = `${apparentTemperature} °C`
const wind = document.querySelector('#wind').textContent = `${windSpeed} °`
const chanceRain = document.querySelector('#chanceRain').textContent = `${chanceOfRain} %`
const windDirection = document.querySelector('#windDirection').textContent = `${windDirectionD} km/h`







