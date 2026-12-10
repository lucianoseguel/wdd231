

const db = "https://reservas-restaurante-ce2f3-default-rtdb.firebaseio.com/reserve.json"



export async function get_reservations(file_url) {
  try{
    const requesturl = file_url

    const request = new Request(requesturl)

    const response = await fetch(request)

    if (!response.ok) {

        throw new Error(`Error HTTP: ${response.status} .`);
    }

    let reservations = await response.json()
    //console.log("Data:")
    //console.log(reservations)
    

    return reservations
  }catch{
    console.log("error")
  }

}


export async function set_reservation(reserve) {
  const res = await fetch(db, {

    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reserve),

  });

  if (!res.ok) {

    throw new Error(`Error saving reservation: (${res.status})`);

  }

 
  
}



