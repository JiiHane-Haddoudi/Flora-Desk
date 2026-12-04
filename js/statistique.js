const dataLocal = JSON.parse(localStorage.getItem("dataLocal"))
import { MeteoData } from "./meteoAPI.js";
const totalEspeceC= document.querySelector('#totalEspeceC')
const totalStockC = document.querySelector('#totalStockC')
const valeurFinanceC = document.querySelector('#valeurFinance')
console.log(totalEspeceC)

totalEspeceC.textContent = `${dataLocal.length}` 

const totalStock = dataLocal.reduce((total, element) => {
    return total + Number(element.quantity)
}, 0)
totalStockC.textContent = totalStock

const valeurFinance = dataLocal.reduce((total, element)=>{
    return total + Number(element.price)
},0)
valeurFinanceC.textContent = valeurFinance

const meteo = await MeteoData('safi')
console.log(meteo)