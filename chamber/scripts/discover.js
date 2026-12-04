
import { places } from '../data/places.mjs';


const displaycard = () => {

    let places_container = document.getElementById("places-section")

    places.forEach(place => {
        places_container.innerHTML += `
        <div class="place-box">
        <p class="place-name"> ${place.name}</p>
        <p class="place-address">${place.address}</p>
        <p class="place-description">${place.description}</p>
        <img src="${place.image}" class="place-image" alt="${place.name}">
        </div>  
        `

    })

}



async function main() {
displaycard()
}



main()