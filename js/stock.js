const carts = document.querySelector('.AllPlants')
const btnSearch = document.querySelector('#btn-search')
const inputSearch = document.querySelector('#recherche-input')
const PlantsFiltrer = document.querySelector('.PlantsFiltrer')
const filtre = document.querySelector('#filtre')

let plants = []
async function loadJson() {
    try{
    const response = await fetch("./data/plants.json")
    if(!response.ok){
        throw new Error('erreur lors de chargement json')
    }
    const data = await response.json()
    plants = data.plants

    afficherProduits(plants)
    localStorage.setItem("dataLocal", JSON.stringify(plants))

    }
    catch{
        console.error(error)
    }
}
loadJson()
const dataLocal = JSON.parse(localStorage.getItem("dataLocal"))


function search() {
    let valueSearch = inputSearch.value.toLowerCase().trim()
    let dataSearch = dataLocal.filter(element => element.name.toLowerCase().trim() === valueSearch || element.scientificName.toLowerCase().trim() === valueSearch)
    afficherProduits(dataSearch)
}
btnSearch.addEventListener('click', search)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        search()
    }
})


filtre.addEventListener('click', () => {
    let valueFiltre = filtre.value.toLowerCase().trim()
    if (valueFiltre === '') {
        afficherProduits(plants)
        return
    }
    let dataFilterCat = dataLocal.filter(element => valueFiltre === element.category.toLowerCase().trim())
    afficherProduits(dataFilterCat)

})

function afficherProduits(plants) {
    carts.innerHTML = ''

    if (plants.length === 0) {
        carts.innerHTML = `<p> Aucun produit pour l'afficher </p>`
        return
    }
    plants.forEach(element => {
        carts.innerHTML += `
        <div  class=" cart relative border rounded-xl w-[260px] h-[365px] rounded-[35px] overflow-hidden shadow-xl" >
            <img src="${element.image}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-[#D6F7E8] via-[#D6F7E8]/30 to-transparent"></div>
            <span class="absolute top-4 right-4 bg-[#D6F7E8]/30 backdrop-blur-md text-[#071D16] text-[15px] p-[5px]  rounded-full">${element.category}</span>
            <div class="text-[#071D16] absolute bottom-0 left-0 z-10 w-full p-4">
                <h2 class="text-xl font-bold">${element.name}</h2>
                <p class="  text-sm italic">${element.scientificName}</p>
                <div class="flex gap-16">
                    <p class="font-bold">${element.quantity} Unites </p>
                    <p class="font-bold">${element.price} DH </p>
                </div>
            </div>
        </div>
        `
    });
}

afficherProduits(plants)