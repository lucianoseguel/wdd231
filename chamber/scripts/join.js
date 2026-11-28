

function get_timestamp() {

    let form = document.getElementById('main-form')
    form.addEventListener("submit", () => {
        document.getElementById("timestamp").value = Date.now()

    })
}


function openingmodal() {

    let modal = document.getElementById('gold-modal');
    let openmodal = document.getElementById("first-button-modal")
    let closemodal = document.getElementById("second-button-modal")

    openmodal.addEventListener("click", () => {
        modal.showModal()
    })

    closemodal.addEventListener("click", () => {
        modal.close()
    })
}



function main() {
    get_timestamp()
    openingmodal()






}





main()