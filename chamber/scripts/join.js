

function get_timestamp() {

    let form = document.getElementById('main-form')
    form.addEventListener("submit", () => {
        document.getElementById("timestamp").value = Date.now()

    })
}





function main() {
    get_timestamp()

        

    


}





main()