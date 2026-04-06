const peopleCorrect = [
    { nombre: "juan", chair: "chair1" },
    { nombre: "ana", chair: "chair2" },
    { nombre: "froshi", chair: "chair3" },
    { nombre: "iuri", chair: "chair4" },
    { nombre: "kevin", chair: "chair5" },
    { nombre: "liuriv", chair: "chair6" },
    { nombre: "grily", chair: "chair7" },
    { nombre: "victor", chair: "chair8" },
    { nombre: "patricio", chair: "chair9" },
    { nombre: "pablo", chair: "chair10" },
    { nombre: "andres", chair: "chair11" },
    { nombre: "camilo", chair: "chair12" }
];

let enter = document.getElementById("enter");

enter.addEventListener("click", () => {
    let input = document.getElementById("input").value.toLowerCase().trim();
    
    let personFound = peopleCorrect.find(p => p.nombre === input);
    console.log(personFound);
    
    let allChairs = document.querySelectorAll(".chairs");

    if (personFound) {        
        const targetChair = document.getElementById(personFound.chair);
        targetChair.style.backgroundColor = "green";

    } else {
        allChairs.forEach(c => {
            if(c.style.backgroundColor !== "green"){
                c.style.backgroundColor = "red"
            }
        });
    }
});