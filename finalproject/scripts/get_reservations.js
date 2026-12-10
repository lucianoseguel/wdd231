
import { get_reservations } from "../scripts/set_get.mjs"
const db = "https://reservas-restaurante-ce2f3-default-rtdb.firebaseio.com/reserve.json"


async function display_reservations() {
    const reservation_container = document.getElementById("all-reserves")
    reservation_container.innerHTML = ""

    const reservations = await get_reservations(db)
    let new_reservations = []
    for (let reservation in reservations){
        
        new_reservations.push(reservations[reservation])

    }

   

    console.log(new_reservations)
    const today = new Date(Date.now())
    const now = `${today.getFullYear()}-${today.getMonth()+1}-${today.getDate()}`
    //console.log(now)



     for (let reservation in new_reservations) {



        reservation_container.innerHTML += ` <div class="reservation-card">
           <h3>${new_reservations[reservation].name} ${new_reservations[reservation].lastname}</h3>
            <p> Date: ${new_reservations[reservation].day}</p>
          <p>Experience: ${new_reservations[reservation].experience}</p>
          <p>People: ${new_reservations[reservation].people}</p>
          <p> Phone: ${new_reservations[reservation].phone}</p>
          <p>Email: ${new_reservations[reservation].email}</p>






    </div>`


    }


    /**----------------------
     *    Filter for today's reservations
     *------------------------**/
    
    const today_button = document.getElementById("filter-today")
    today_button.addEventListener("click", () => {
        let today_reservations = new_reservations.filter(reservation => reservation.day === now)
        reservation_container.innerHTML =""
        
    for (let reservation in today_reservations) {



        reservation_container.innerHTML += ` <div class="reservation-card">
           <h3>${today_reservations[reservation].name} ${today_reservations[reservation].lastname}</h3>
            <p> Date: ${today_reservations[reservation].day}</p>
          <p>Experience: ${today_reservations[reservation].experience}</p>
          <p>People: ${today_reservations[reservation].people}</p>
          <p> Phone: ${today_reservations[reservation].phone}</p>
          <p>Email: ${today_reservations[reservation].email}</p>






    </div>`


    }


    

    })


    /**----------------------
     *    Filter for all reservations
     *------------------------**/

    const all_button = document.getElementById("filter-all")
    all_button.addEventListener("click", () => {
        reservation_container.innerHTML =""
        
    for (let reservation in new_reservations) {



        reservation_container.innerHTML += ` <div class="reservation-card">
           <h3>${new_reservations[reservation].name} ${new_reservations[reservation].lastname}</h3>
            <p> Date: ${new_reservations[reservation].day}</p>
          <p>Experience: ${new_reservations[reservation].experience}</p>
          <p>People: ${new_reservations[reservation].people}</p>
          <p> Phone: ${new_reservations[reservation].phone}</p>
          <p>Email: ${new_reservations[reservation].email}</p>






    </div>`


    }


    

    })

    
    
    






}



async function main() {

    display_reservations()

}

main()