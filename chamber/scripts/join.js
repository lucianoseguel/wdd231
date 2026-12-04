
let lastmod = document.getElementById('lastModified')

lastmod.textContent = `Last Modified: ${document.lastModified}`

//Current year function

const current_year = document.getElementById("currentyear");


current_year.textContent = new Date().getFullYear()


/**-----------------------------------------------------------------------------------------------------------------------
 *                                                    JOIN.JS
 *-----------------------------------------------------------------------------------------------------------------------**/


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