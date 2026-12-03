const carts = document.querySelector('.AllPlants')
const btnSearch = document.querySelector('#btn-search')
const inputSearch = document.querySelector('#recherche-input')
const filtre = document.querySelector('#filtre')
const addBtn = document.querySelector('#addBtn')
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
    catch(error){
        console.error(error)
    }
}
loadJson()
const dataLocal = JSON.parse(localStorage.getItem("dataLocal"))


function search() {
    let valueSearch = inputSearch.value.toLowerCase().trim()
    let dataSearch = plants.filter(element => element.name.toLowerCase().trim().includes(valueSearch)  || element.scientificName.toLowerCase().trim().includes(valueSearch) )
    afficherProduits(dataSearch)
}
btnSearch.addEventListener('click', search)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        search()
    }
})


filtre.addEventListener('change', () => {
    let valueFiltre = filtre.value.toLowerCase().trim()
    if (valueFiltre === '') {
        afficherProduits(plants)
        return
    }
    let dataFilterCat = plants.filter(element => valueFiltre === element.category.toLowerCase().trim())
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

addBtn.addEventListener('click', (e)=>{
    const modalContainer = document.querySelector('#modalContainer')
    modalContainer.innerHTML = `
        <div id="modal" class="modal-div fixed inset-0 z-[999] bg-black/50 flex justify-center items-center">

            <div class=' bg-[#D6F7E8] w-[700px]  max-h-[90vh] overflow-y-auto p-6 rounded-2xl shadow-2xl'>
            

                <button id="closeMdl" class="btn-closeMdl text-xl">x</button>

                <h2 class="font-bold text-xl mb-5">
                    Ajouter une plante
                </h2>

                <form id="plantForm" class="flex flex-col gap-3">
                <div class='flex gap-12'>
                    <input id="name" type="text"
                        placeholder="Nom de la plante"
                        class="border rounded-xl p-3 w-[300px]" required>

                    <input id="scientificName" type="text"
                        placeholder="Nom scientifique"
                        class="border rounded-xl p-3 w-[300px]" required>
                </div>
                    <select id="category" class="border bg-white rounded-xl p-3" required>
                        <option value="">Choisir catégorie</option>
                        <option value="Aromatique">Aromatique</option>
                        <option value="Plante d'intérieur">Plante d'intérieur</option>
                        <option value="Arbre fruitier">Arbre fruitier</option>
                        <option value="Succulente">Succulente</option>
                        <option value="Plante ornementale">Plante ornementale</option>
                    </select>

                    <input id="exposition" type="text"
                        placeholder="Exposition"
                        class="border rounded-xl p-3" required>

                    <input id="watering" type="text"
                        placeholder="Arrosage"
                        class="border rounded-xl p-3" required>
                <div class='flex gap-12'>
                    <input id="quantity" type="number"
                        placeholder="Quantité"
                        class="border rounded-xl p-3 w-[300px]" required>

                    <input id="price" type="number"
                        placeholder="Prix unitaire"
                        class="border rounded-xl p-3 w-[300px]" required>
                </div>
                    <input id="image" type="url"
                        placeholder="URL Image (optionnelle)"
                        class="border rounded-xl p-3">

                    <button type="submit" id="btnAddPlant"
                        class="bg-[#187C81] text-white rounded-xl p-3">
                        Ajouter
                    </button>

                </form>
            </div>
        </div>
    `
    const closeBtn = document.querySelector('#closeMdl')
    closeBtn.addEventListener('click', ()=>{
        modalContainer.classList.add('hidden')
    })
})