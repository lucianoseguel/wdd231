import { set_reservation } from "../scripts/set_get.mjs";


// Seleccionamos el formulario y el botón
const form = document.querySelector("form");
const sumbit_button = document.querySelector("#form-submit-button");

form.addEventListener("submit", async (e) => {

    e.preventDefault();
   
    let form_name = document.getElementById('name').value;
    let form_lastname = document.getElementById('lastname').value;
    let form_email = document.getElementById('email').value
    let form_phone = document.getElementById('phone').value
    let form_day = document.getElementById('day').value
    let form_experience = document.getElementById('type-experience').value
    let form_people = document.getElementById('people').value


    /**--------------------------------------------
     *               Seting vairables for save the reservation
     *---------------------------------------------**/
    const new_reserve = {

        name: form_name,
        lastname: form_lastname,
        email: form_email,
        phone: form_phone,
        day: form_day,
        experience: form_experience,
        people: form_people,

    };



    const params = new URLSearchParams({ //Path for reservation.html

        name: new_reserve.name,

        lastname: new_reserve.lastname,
        email: new_reserve.email,
        phone: new_reserve.phone,
        day: new_reserve.day,
        "type-experience": new_reserve.experience,
        people: String(new_reserve.people),

    });
    
    //console.log(params)
    
    try {
        // disable submitbutton
        sumbit_button.disabled = true;
        sumbit_button.textContent = "Saving...";

        // Send the reserve
        await set_reservation(new_reserve);

        // Redirect finnaly to reservation.html
        window.location.href = `reservation.html?${params.toString()}`;


    } catch (error) {

        alert(`Could not save reservation: ${error.message}`);
        sumbit_button.disabled = false;
        sumbit_button.textContent = "Make Reservation";
    }
});