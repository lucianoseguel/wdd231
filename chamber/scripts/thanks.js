function getDataform() {
    const myInfo = new URLSearchParams(window.location.search)
    console.log(myInfo)
    const name = myInfo.get('firstname')
    const lastname = myInfo.get('lastname')
    const email = myInfo.get('email')
    const phone = myInfo.get('phone')
    const organization_name = myInfo.get('organization')
    const membership = myInfo.get('membership')
    const description = myInfo.get("organization-description")
    const timestamp = myInfo.get('timestamp')
    let newdate = new Date(Number(timestamp))
    let day = newdate.getDate()
    let month = newdate.getMonth() + 1
    let year = newdate.getFullYear()
    let hour = newdate.getHours()
    let minute = newdate.getMinutes()

    let formattedDate = `${day}/${month}/${year} ${hour}:${minute}`



    const formResults = document.getElementById("form-results")
    formResults.innerHTML = `
    <div>
    <h2>Your Information</h2>
    <p>Name: ${name}</p>
    <p>Last Name: ${lastname}</p>
    <p>Email: ${email}</p>
    <p>Phone: ${phone}</p>
    <p>Organization Name: ${organization_name}</p>
    <p>Membership: ${membership}</p>
    <p>Description: ${description}</p>
    <p>Submited at ${formattedDate}</p>
    
    </div>`




}

getDataform() 
