function reservar(ciudad){

alert("✈️ Reserva iniciada para viajar a " + ciudad);

}

function suscribir(){

let email = document.getElementById("email").value;

if(email !== ""){
document.getElementById("mensaje-suscripcion").innerText =
"Gracias por suscribirte ✈️";
}

}

function buscar(){

let input = document.getElementById("buscador").value.toLowerCase();
let cards = document.querySelectorAll(".card");

cards.forEach(card => {

let city = card.getAttribute("data-city");

if(city.includes(input)){
card.style.display="block";
}else{
card.style.display="none";
}

});

}