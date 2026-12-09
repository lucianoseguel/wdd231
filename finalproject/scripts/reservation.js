
/*Geting reservation information */

function reservation_localstorage () {

    window.localStorage.getItem("reservation")

    const button_form = document.getElementById("form-submit-button")

    button_form.addEventListener("click", () =>{

        let name = document.getElementById("name").value
        let lastname = document.getElementById("lastname").value
        let email = document.getElementById("email").value
        let phone = document.getElementById("phone").value
        let reservation_day = document.getElementById("day").value
        let experience = document.getElementById("type-experience").value

        window.localStorage.setItem("reservation", JSON.stringify([name, lastname,email, phone,reservation_day, experience])
        )

    } )

}