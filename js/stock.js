const carts = document.querySelector('.AllPlants')
const btnSearch = document.querySelector('#btn-search')
const inputSearch = document.querySelector('#recherche-input')
const filtre = document.querySelector('#filtre')
const addBtn = document.querySelector('#addBtn')
let plants = []
// fetch data json produits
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

// search produits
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

// filtrer donnees
filtre.addEventListener('change', () => {
    let valueFiltre = filtre.value.toLowerCase().trim()
    if (valueFiltre === '') {
        afficherProduits(plants)
        return
    }
    let dataFilterCat = plants.filter(element => valueFiltre === element.category.toLowerCase().trim())
    afficherProduits(dataFilterCat)

})
// afficher produits
function afficherProduits(plants) {
    carts.innerHTML = ''
// if aucun data 
    if (plants.length === 0) {
        carts.innerHTML = `<p> Aucun produit pour l'afficher </p>`
        return
    }
// else 
    plants.forEach(element => {
        carts.innerHTML += `
        <div data-id="${element.id}"  class="cart relative border rounded-xl w-[260px] h-[365px] rounded-[35px] overflow-hidden shadow-xl" >
            <img src="${element.image}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-[#D6F7E8] via-[#D6F7E8]/30 to-transparent"></div>
            <span class="absolute top-4 right-4 bg-[#D6F7E8]/30 backdrop-blur-md text-[#071D16] text-[15px] p-[5px]  rounded-full">${element.category}</span>
            <span class = 'stockCritique absolute top-4 left-4 bg-[#D6F7E8] backdrop-blur-md text-red-500 text-[15px] p-[5px]  rounded-full'></span>
            <div class="text-[#071D16] absolute bottom-0 left-0 z-10 w-full p-4">
                <h2 class="text-xl font-bold">${element.name}</h2>
                <p class="  text-sm italic">${element.scientificName}</p>
                <div class="flex gap-16">
                    <p id='elementQuantity' class="font-bold">${element.quantity} Unites </p>
                    <p class="font-bold">${element.price} DH </p>
                </div>
            </div>
        </div>
        `


    })
//stock critique    
            const stockCritique = document.querySelectorAll('.stockCritique')
        plants.forEach((element, index)=> {
            if(element.quantity <= 5){
            stockCritique[index].textContent = 'Stock Critique'
        }
        })
    
}
// ajouter new produit
addBtn.addEventListener('click', (e)=>{
    
    const modalContainer = document.querySelector('#modalContainer')
    modalContainer.classList.remove('hidden')
    modalContainer.innerHTML = `
        <div id="modal" class="modal-div fixed inset-0 z-[999] bg-black/50 flex justify-center items-center">

            <div class=' w-full  bg-[#D6F7E8] max-w-[700px]  max-h-[90vh] overflow-y-auto p-6 rounded-2xl shadow-2xl'>
            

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
// button du fermer modal
    const closeBtn = document.querySelector('#closeMdl')
    closeBtn.addEventListener('click', ()=>{
        modalContainer.classList.add('hidden')
    })
// submit formulaire du enregistrer new produit
const plantForm = document.querySelector('#plantForm')
plantForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    const name = document.querySelector('#name').value.trim()
    const scientificName = document.querySelector('#scientificName').value.trim()
    const category= document.querySelector('#category').value.trim()
    const exposition = document.querySelector('#exposition').value.trim()
    const watering = document.querySelector('#watering').value.trim()
    const quantity = document.querySelector('#quantity').value.trim()
    const price = document.querySelector("#price").value.trim()
    const image = document.querySelector('#image').value.trim()
// regex
    const regexName = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/
    const regexSCName = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/
    const regexExpo = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/
    const regexWatering = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/
    const regexQuantity = /^\d+$/
    const regexPrice = /^\d+(\.\d{1,2})?$/
    const regexImage = /^\s*$|^https?:\/\/.+/i

    if(!regexName.test(name)){
        alert('Nom invalide : 2 a 50 caracteres')
        return
    }
    if(!regexSCName.test(scientificName)){
        alert('Nom scientifique invalide ')
        return
    }
    if (!regexWatering.test(watering)) {
        alert("Arrosage invalide")
        return
    }
    if (!regexExpo.test(exposition)) {
    alert("Exposition invalide")
    return
    }
    if (!regexQuantity.test(quantity)) {
    alert("La quantité doit être un nombre entier positif")
    return
    }
    if (!regexPrice.test(price)) {
    alert("Le prix doit être un nombre positif avec maximum 2 décimales")
    return
    }
    if (!regexImage.test(image)) {
    alert("URL de l'image invalide")
    return
    }

    const newPlant = {
        id: `plt-${Date.now()}`,
        name : name,
        scientificName : scientificName,
        category : category,
        exposition : exposition, 
        watering : watering,
        quantity : quantity,
        price : price, 
        image : image
    }
    plants.push(newPlant)
    afficherProduits(plants) 
    localStorage.setItem('dataLocal', JSON.stringify(plants))
    modalContainer.classList.add('hidden')
})
})
// afficher modal pour edit et delete
carts.addEventListener('click', (e)=>{
    const cart = e.target.closest('.cart')
    if (!e.target.closest('.cart')){
        return
    }
    const id = cart.dataset.id 
    const plant = plants.find(element => element.id === id) 
    console.log(id)
    if(e.target.closest('.cart')){
        
    
    const modalContainer = document.querySelector('#modalContainer')
    modalContainer.classList.remove('hidden')
    modalContainer.innerHTML = `
        <div id="modal" class="modal-div fixed inset-0 z-[999] bg-black/50 flex justify-center items-center">

            <div class=' bg-[#D6F7E8] w-[700px]  max-h-[90vh] overflow-y-auto p-6 rounded-2xl shadow-2xl'>
            

                <button id="closeMdl" class="btn-closeMdl text-xl">x</button>

                <h2 class="font-bold text-xl mb-5">
                    Modifier la plante
                </h2>

                <form id="plantForm" class="flex flex-col gap-3">
                <div class='flex gap-12'>
                    <input value='${plant.name}' id="name" type="text"
                        placeholder="Nom de la plante"
                        class="border rounded-xl p-3 w-[300px]" required>

                    <input value='${plant.scientificName}' id="scientificName" type="text"
                        placeholder="Nom scientifique"
                        class="border rounded-xl p-3 w-[300px]" required>
                </div>
                    <select value="" id="category" class="border bg-white rounded-xl p-3" required>
                        <option ">Choisir catégorie</option>
                        <option value="Aromatique">Aromatique</option>
                        <option value="Plante d'intérieur">Plante d'intérieur</option>
                        <option value="Arbre fruitier">Arbre fruitier</option>
                        <option value="Succulente">Succulente</option>
                        <option value="Plante ornementale">Plante ornementale</option>
                    </select>

                    <input value='${plant.exposition}' id="exposition" type="text"
                        placeholder="Exposition"
                        class="border rounded-xl p-3" required>

                    <input value='${plant.watering}' id="watering" type="text"
                        placeholder="Arrosage"
                        class="border rounded-xl p-3" required>
                <div class='flex gap-12'>
                    <input value='${plant.quantity}' id="quantity" type="number"
                        placeholder="Quantité"
                        class="border rounded-xl p-3 w-[300px]" required>

                    <input value='${plant.price}' id="price" type="number"
                        placeholder="Prix unitaire"
                        class="border rounded-xl p-3 w-[300px]" required>
                </div>
                    <input value='${plant.image}' id="image" type="url"
                        placeholder="URL Image (optionnelle)"
                        class="border rounded-xl p-3">
                <div class='flex gap-12'>    
                    <button type="submit" id="btnAddPlant"
                        class="bg-[#187C81] text-white rounded-xl p-3 w-[300px]">
                        Enregistrer
                    </button>
                    <button id='supprimerBtn' class='w-[300px] rounded-xl border-[2px] border-[#187C81] hover:bg-[#187C81] hover:text-white'> 
                        Supprimer 
                    </button>
                </div>
                </form>
            </div>
        </div>
    `
    document.querySelector('#category').value = plant.category
const supprimerBtn = document.querySelector('#supprimerBtn')
    const form = document.querySelector('#plantForm')

// update even
    form.addEventListener('submit', (e)=>{
        e.preventDefault()
        const name = document.querySelector('#name').value
        const scientificName = document.querySelector('#scientificName').value.trim()
        const category= document.querySelector('#category').value.trim()
        const exposition = document.querySelector('#exposition').value.trim()
        const watering = document.querySelector('#watering').value.trim()
        const quantity = document.querySelector('#quantity').value.trim()
        const price = document.querySelector("#price").value.trim()
        const image = document.querySelector('#image').value.trim()

        plants = plants.map(element =>{
            if(element.id ===plant.id){
                return {
                    id : element.id,
                    name,
                    scientificName,
                    category,
                    exposition,
                    watering,
                    quantity,
                    price,
                    image: image || element.image
                }
            }
            return element

        })
        localStorage.setItem('dataLocal', JSON.stringify(plants))
        afficherProduits(plants)
        modalContainer.classList.add('hidden')
    })
// delete produit even
    supprimerBtn.addEventListener('click', (e)=>{
        e.preventDefault()
            alert('Vous voulez supprimer cette produit !')
             plants = plants.filter(element => element.id !== plant.id)
            localStorage.setItem('dataLocal', JSON.stringify(plants))
            afficherProduits(plants)
            modalContainer.classList.add('hidden')

        
    })
    const closeBtn = document.querySelector('#closeMdl')
    closeBtn.addEventListener('click', ()=>{
        modalContainer.classList.add('hidden')
    })
}

})
//tri
const tri = document.querySelector('#tri');
tri.addEventListener('change', () => {
    let valeurTri = tri.value;
    let produitsTries = [...plants]; 
    switch (valeurTri) {
        case 'name-asc':
            produitsTries.sort((a, b) =>
                a.name.localeCompare(b.name) 
            );
            break;
        case 'name-desc':
            produitsTries.sort((a, b) =>
                b.name.localeCompare(a.name)
            );
            break;
        case 'price-asc':
            produitsTries.sort((a, b) =>
               ( a.price) - ( b.price)
            );
            break;
        case 'price-desc':
            produitsTries.sort((a, b) =>
               ( b.price) - (a.price)
            );
            break;
        case 'quantity-asc':
            produitsTries.sort((a, b) =>
                (a.quantity) - (b.quantity)
            );
            break;
        case 'quantity-desc':
            produitsTries.sort((a, b) =>
                (b.quantity) - (a.quantity)
            );
            break;
    }
afficherProduits(produitsTries)

});