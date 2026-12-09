
/**------------------------------------------------------------------------
 *                           EXPERIENCE SECTION
 *------------------------------------------------------------------------**/

import { experiences } from '../data/experiences.mjs';
import { products } from '../data/products.mjs';


async function experiencecard_display() {


    const experience_container = document.getElementById('experience-section')

    experiences.forEach(experience => {
        experience_container.innerHTML += `
    <div class="experience-card">
    <h3> ${experience.title}</h3>
    <p>Category: ${experience.category}</p>
    <p>Duration: ${experience.duration}</p>
    <button popovertarget="${experience.id}"> Learn More </button>

    <dialog id="${experience.id}" class="experience-dialog" popover>
    <button popovertargetaction="hide" popovertarget="${experience.id}" class="close-modal">Close</button>

        <h2>${experience.title}</h2>
        <p>${experience.description}</p>
        <p>Price: ${experience.price} ARS</p    
            <p>Includes:</p>
            <ul>
                ${experience.includes.map(include => `<li>${include}</li>`).join('')}
            </ul>
        <p> Experience Time: ${experience.schedule} </p>
    
    </dialog>


    </div>`

    })

}




function products_display() {
    //Containers
    const white_container = document.getElementById("white-modal")
    const red_container = document.getElementById("red-modal")

    //Filter for red and white wines

    const white_wines = products.filter(product => { return product.category == "White" })
    console.log(white_wines)

    const red_wines = products.filter(product => { return product.category == "Red" })
    console.log(red_wines)

    //Creation of modals and cards for each wine

    white_wines.forEach(wine => {
        white_container.innerHTML += `
            <div class="wine-card">
            <img src="${wine.image}" alt="${wine.name}" loading="lazy">
            <p class="wine-name"> ${wine.name} </p>
            <p class="wine-price"> Price: $${wine.price} </p>
            <p class="wine-description"> Description: ${wine.description}</p>
            </div>
        


        `
    })



    red_wines.forEach(wine => {
        red_container.innerHTML += `
            <div class="wine-card">
            <img src="${wine.image}" alt="${wine.name}" loading="lazy">
            <p class="wine-name"> ${wine.name} </p>
            <p class="wine-price"> Price: $${wine.price} </p>
            <p class="wine-description"> Description: ${wine.description}</p>
            </div>
        


        `
    })






}



function set_day_today(){
const day = document.getElementById('day')

day.min = new Date(Date.now()).toLocaleDateString('en-CA');




}


function main() {
    experiencecard_display()
    products_display()
    set_day_today()

}


main()