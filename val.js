let form = document.getElementById("form");
let inputForm = document.getElementById("inputForm");

let enter = document.getElementById("enter");
let inputValidacion = document.getElementById("input");

let allChairs = document.querySelectorAll(".chairs");
let peopleCorrect = [];
//let peopleCorrect = JSON.parse(localStorage.getItem("pasajerosGuardados")) || []; // si se necesita memoria al recargar la página, remplace la linea 8 por este código
form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    let nuevoNombre = inputForm.value.toLowerCase().trim();

    if (nuevoNombre === "") {
        alert("Por favor ingrese un nombre válido.");
        return;
    }
    let numeroSilla = peopleCorrect.length + 1;

    if (numeroSilla > 12) {
        alert("El bus ya está lleno, no hay más sillas.");
        return;
    }
    let nuevoPasajero = {
        nombre: nuevoNombre,
        chair: "chair" + numeroSilla
    };
    peopleCorrect.push(nuevoPasajero);
    let datosEmpaquetados = JSON.stringify(peopleCorrect);

    localStorage.setItem("pasajerosGuardados", datosEmpaquetados);
    inputForm.value = "";
});

enter.addEventListener("click", () => {
    let input = inputValidacion.value.toLowerCase().trim();
    let personFound = peopleCorrect.find(p => p.nombre === input);
        
    if (personFound) {        
        let targetChair = document.getElementById(personFound.chair);
        targetChair.style.backgroundColor = "green";
    } 
    else {
        allChairs.forEach(c => {
            if(c.style.backgroundColor !== "green"){
                c.style.backgroundColor = "red";
            }
        });
    }
});