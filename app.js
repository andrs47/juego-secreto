// let titulo = document.querySelector('h1');
// titulo.innerHTML = 'Juego del número secreto';

// let parrafo = document.querySelector('p');
// parrafo.innerHTML = 'Indica un número del 1 al 10';
let numeroSecreto = 0;
let intentos = 0;
let numeroMaximo = 10;

let listaNumerosSorteados = [];

function asignarTextoElemento (elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez': 'veces'}`)

        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor')
        }else{
            asignarTextoElemento('p','El número secreto es mayor')
        }
        intentos++;
        limpiarCaja();
    }
    return;


    // console.log(typeof(numeroDeUsuario)); //Sirve para ver que tipo de dato es
    // console.log(numeroSecreto);
    // console.log(typeof(numeroSecreto)); // Ver el tipo de dato
    // console.log(numeroDeUsuario);
    // console.log(numeroDeUsuario == numeroSecreto)
    // return;
}
//querySelector con # nos da un ByID 
function limpiarCaja(){
//     let valorCaja = document.querySelectro('#valorUsuario');
//     valorCaja.value = ''; también es posible hacer este método 
// }
    document.querySelector('#valorUsuario').value = '';
}


function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indicar un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //Si el numero generado esta incluido en la lista, entonces:
if(listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento(`p`,`Ya se sortearon todos los número posibles`)
}else{
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    }else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}
    
}

function reiniciarJuego() {
    //Primero necesito limpiar la caja
    limpiarCaja(); 
    //indicar mensaje de intervalo de numero
    //Generar numero aleatorio
    // numeroSecreto = generarNumeroSecreto();
    //Inicializar el numero de intentos
    // intentos = 1;

    condicionesIniciales();
    //Deshabilitar el bonoton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();


// asignarTextoElemento('h1','Juego del número secreto!');
// asignarTextoElemento('p','Indicar un número del 1 al 10');