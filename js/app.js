//Declaramos las variables que almaceneran cada uno de los dados
let dado1=0, dado2=0, dado3=0, pj1 = 0, pj2 = 0, rondas=0, contador=1;
// creamos una funcion para generar las caras de los dados aleatoriamente y para mostrar las imagenes para el jugador correspondiente 
function dados(img1, img2, img3) {
    // Generamos los números alateorios de las caras de los dados
    //Math.floor -> en un metodo que se ultiliza para redondear hacia abajo
    //Math.ramdom() -> es un metodo que se utiliza para generar un número aleatoriamente 0 y 1
    dado1 = Math.floor(Math.random() * 6) + 1;
    dado2 = Math.floor(Math.random() * 6) + 1;
    dado3 = Math.floor(Math.random() * 6) + 1;

    //Sustituimos la imagen actual por la cara de los dados
    // utilizamos interpolación de varables ${variable}  con las comillas invertidas para la imagen sea correcta segun la cara generada aleatoriamente
    img1.src = `imagenes/${dado1}.jpeg`;
    img2.src = `imagenes/${dado2}.jpeg`;
    img3.src = `imagenes/${dado3}.jpeg`;
    console.log('dado1,dado2,dado3');
}
// Creamos una funcion donde calculamos el puntaje optenido del jugador
function calcularPuntaje(d1,d2,d3){
    // operadores logicos y ->&&, o-> ||, no -> !
    if(d1 == d2 && d1 == d3)
        return 15;
    else if (d1 == d2 || d1 == d3 || d2 == d3)
        return 8;
    else if (d1+d2+d3 > 15)
        return 10;
    else if (d1+d2+d3 < 10)
        return 5;
    else
        return 6; 
}
function findeljuego() {
}
//Almacenamos en la variable btnj1 el objeto del boton que se encuentra en codigo HTMLdel del jugador 1
//document -> hace referencia a la pagina HTML
//getElementById -> es un metodo que se utiliza para obtener el objeto HTML a travez de su ID
let btnj1 = document.getElementById('btnj1')
let btnj2 = document.getElementById('btnj2')

//addEvetListener(evento, coliback) -> es un metodo que se utiliza para asignar eventos a un objeto en este caso, se asignara un evento click
btnj1.addEventListener('click', () => {
    // Mostramos las imgenes de las imagenes de las caras de los dados que obtuvimos aleatoriamente
    let img1j1 = document.getElementById('img1j1');
    let img2j1 = document.getElementById('img2j1');
    let img3j1 = document.getElementById('img3j1');
    dados(img1j1, img2j1, img3j1);
    pj1 += calcularPuntaje(dado1,dado2,dado3);
    document.getElementById(`puntaje1`).innerText = pj1;
    btnj1.disabled = true;
    btnj2.disabled = false;
})

btnj2.addEventListener('click', () => {
    let img1j2 = document.getElementById('img1j2');
    let img2j2 = document.getElementById('img2j2');
    let img3j2 = document.getElementById('img3j2');
    dados(img1j2, img2j2, img3j2);
    pj2 += calcularPuntaje(dado1,dado2,dado3);
    document.getElementById(`puntaje2`).innerText = pj2;
    btnj1.disabled = false;
    btnj2.disabled = true;
    if(contador == rondas){
        findeljuego();
        document.querySelector('.vuelta').style.display = 'block'
            let  resultado = document.getElementById("resultado");
                if(pj1 > pj2){
                    resultado.innerText = "GANADOR: "+ document.getElementById("nj1").innerText
                } 
                    else if(pj1 < pj2){
                        resultado.innerText = "GANADOR: "+ document.getElementById("nj2").innerText;
                    }        
                        else{
                            resultado.innerText = "EMPATE";
                        }
    } else { 
        contador++;
    }
})

// Mostramos los nombres de los jugadores en cada uno de los paneles correspondientes
document.getElementById(`btncomenzar`).addEventListener(`click`,() => {
    // La propiedad devuelve el valor del objeto html
    // La propiedad disabled activa/desactva un elemento html
    document.getElementById(`nj1`).innerText = document.getElementById(`j1`).value;
    document.getElementById(`nj2`).innerText = document.getElementById(`j2`).value;
    document.getElementById(`btncomenzar`).disabled = true;
    btnj1.disabled = false;
    rondas = parseInt(document.getElementById('rondas').value);
})
document.getElementById("btns").addEventListener("click", () => {
    dado1 = 0, dado2 = 0, dado3 = 0, pj1 = 0, pj2 = 0, rondas = 0, contador = 1;
    document.getElementById("puntaje1").innerText = "0";
    document.getElementById("puntaje2").innerText = "0";
    
    document.getElementById('img1j1').src = "imagenes/dadof.jpeg";
    document.getElementById('img2j1').src = "imagenes/dadof.jpeg";
    document.getElementById('img3j1').src = "imagenes/dadof.jpeg";
    document.getElementById('img1j2').src = "imagenes/dadof.jpeg";
    document.getElementById('img2j2').src = "imagenes/dadof.jpeg";
    document.getElementById('img3j2').src = "imagenes/dadof.jpeg" 
    document.getElementById("j1").value = "";
    document.getElementById("j2").value = "";
    document.getElementById("rondas").value = "";
    document.getElementById("nj1").innerText = "";
    document.getElementById("nj2").innerText = "";
    document.getElementById("resultado").innerText = "";
    
    document.querySelector('.vuelta').style.display = 'none';
    
    document.getElementById("btncomenzar").disabled = false;
    btnj1.disabled = true;
    btnj2.disabled = true;
})