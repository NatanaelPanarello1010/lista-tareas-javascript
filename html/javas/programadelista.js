function buscarNombre  (listaNombres, nombreBuscar) {
    return listaNombres.includes(nombreBuscar);
}


//lista de nombres

let listaNombres = ["Luisina", "Gabriel", "Ibra", "Juan"];

//User pueda ingresar por pantalla 

let nombreBuscar = prompt ("Ingresa el nombre a buscar: ");

//busquemos si esta o no

let estaONo = buscarNombre (listaNombres, nombreBuscar);



//informar por pantalla

if (estaONo == true) {
    console.log("El nombre está en la lista");
}
else {

    console.log("El nombre no está en la lista");
}

//