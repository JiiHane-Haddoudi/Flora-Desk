import { MeteoData } from "./meteoAPI.js";
let villeDefaut = 'Safi'
const data = await MeteoData(villeDefaut)

const searchVille = document.querySelector('#inputVille').value
const ville = document.querySelector('#ville')
const degreCel = document.querySelector('#degreCel') 


 let Degree = data.current.temperature_2m
 degreCel.textContent = `${Degree}°`

 ville.textContent = villeDefaut