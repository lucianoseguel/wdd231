

/*Geting reservation information */

function getting_form_info(){

    const myInfo = new URLSearchParams(window.location.search)
    let name = myInfo.get("name")
    let lastname = myInfo.get("lastname")
    let email = myInfo.get("email")
    let day_reserve = myInfo.get("day")
    let experience = myInfo.get("type-experience")
    let people = myInfo.get("people")

    console.log(name,lastname,experience,day_reserve)

    
}



getting_form_info()


