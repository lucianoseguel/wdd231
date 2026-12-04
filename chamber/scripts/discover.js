
let lastmod = document.getElementById('lastModified')

lastmod.textContent = `Last Modified: ${document.lastModified}`

//Current year function

const current_year = document.getElementById("currentyear");


current_year.textContent = new Date().getFullYear()

/**-----------------------------------------------------------------------------------------------------------------------
 *                                                    DISCOVER JS
 *-----------------------------------------------------------------------------------------------------------------------**/
import { places } from '../data/places.mjs';


const displaycard = () => {
    //Card creator for discover elements

    let places_container = document.getElementById("places-section")

    places.forEach(place => {
        places_container.innerHTML += `
        <div class="place-box">
        <p class="place-name"> ${place.name}</p>
        <p class="place-address">Address: ${place.address}</p>
        <p class="place-description">${place.description}</p>
        <img src="${place.image}" class="place-image" alt="${place.name}" loading="lazy">
        <button> Learn More </button>
        </div>  
        `

    })

}


const getdate = () =>{
    let time_container = document.getElementById("last-time")
    let message

   const last_date = localStorage.getItem("lastdate")
   if (last_date == null){
    //SETTING the current date
    localStorage.setItem("lastdate", Date.now())
    time_container.innerHTML = `<p>Welcome to discover page! This is your first entry </p>
    `


   }else{

    //GETTING THE LAST TIME AND DAYS
    const first_date = new Date(Number(last_date))
    //console.log(new Date(Number(last_date)).getDate())
    const difference = Date.now() - first_date;

    const minutes = Math.floor(difference / 60000);
    const hours = Math.floor(difference / 3600000);
    const days = Math.floor(difference / 86400000);

    if (days >= 1) {
     message = `${days} day(s) ago`;
    } else if (hours >= 1) {
      message =`${hours} hours ago`;
    } else if (minutes >= 1) {
     message = `${minutes} minutes ago`;
    } else {
     message = 'A moment ago';
    }

    time_container.innerHTML = `
    <p>Welcome Again! your last conection was ${message} at ${first_date.getMonth()+1}/${first_date.getDate()}/${first_date.getFullYear()} ${first_date.getHours()}:${first_date.getMinutes()} </p>
    `


    localStorage.setItem("lastdate", Date.now())



   }
}



async function main() {
displaycard()
getdate()
}



main()