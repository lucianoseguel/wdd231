

/*Geting reservation information */

function getting_form_info() {

    //let get_reservation_local = JSON.parse(window.localStorage.getItem("reservation-info"))


    const myInfo = new URLSearchParams(window.location.search)
        let name = myInfo.get("name") 
        let lastname = myInfo.get("lastname") 
        let email = myInfo.get("email") 
        let day_reserve = myInfo.get("day") 
        let experience = myInfo.get("type-experience") 
        let people = myInfo.get("people") 
        console.log(name, lastname )
       
        if (name !== null)   {
      
        window.localStorage.setItem("reservation-info", JSON.stringify([name, lastname, email, day_reserve, experience, people]))

    
        }

    

}







function display_reservation() {
    getting_form_info()

    let get_reservation_local = JSON.parse(window.localStorage.getItem("reservation-info"))
    console.log(get_reservation_local)


    const reservation_container = document.getElementById("reservation-info")

    if (get_reservation_local == null) {

        reservation_container.innerHTML += `
    <div class="resvation-information">
    <h2>Not reservation yet</h2>
    <a  href="index.html">Make a reservation</a>


    </div>`

    } else {
        reservation_container.innerHTML += `
    <div class="resvation-information">
    <h2>Reservation Successful</h2>
    <p><strong>Name:</strong> ${get_reservation_local[0]}</p>
    <p><strong>Last Name:</strong> ${get_reservation_local[1]}</p>
    <p><strong>Email:</strong> ${get_reservation_local[2]}</p>
    <p><strong>Date of Reservation:</strong> ${get_reservation_local[3]}</p>
    <p><strong>Experience:</strong> ${get_reservation_local[4]}</p>
    <p><strong>Number of People:</strong> ${get_reservation_local[5]}</p>

    </div>`
    }




}




display_reservation()