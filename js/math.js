/*1. Número aleatorio entre dos valores

Objetivo: generar un número entre un mínimo y máximo. 
function generarAleatorio() {
    let min = parseInt(document.getElementById("min").value);
    let max = parseInt(document.getElementById("max").value);

    let resultado = Math.floor(Math.random() * (max - min + 1)) + min;

    document.getElementById("resultado").innerText = resultado;
}*/

/*2. Calcular raíz cuadrada

Objetivo: usar Math.sqrt()

function calcularRaiz() {
    let numero = parseFloat(document.getElementById("numero").value);

    let resultado = Math.sqrt(numero);

    document.getElementById("resultado").innerText = resultado;
}*/

/*3. Potencia de un número

Objetivo: usar Math.pow()

function calcularPotencia() {
    let base = parseFloat(document.getElementById("base").value);
    let exponente = parseFloat(document.getElementById("exponente").value);

    let resultado = Math.pow(base, exponente);

    document.getElementById("resultado").innerText = resultado;
}*/

/*4. Redondear números

Objetivo: usar Math.round(), Math.floor() y Math.ceil()

function redondear() {
    let numero = parseFloat(document.getElementById("numero").value);

    let round = Math.round(numero);
    let floor = Math.floor(numero);
    let ceil = Math.ceil(numero);

    document.getElementById("resultado").innerText =
        "Round: " + round + 
        " Floor: " + floor + 
        " Ceil: " + ceil;
}*/

/*5. Valor absoluto

Objetivo: usar Math.abs()

function valorAbsoluto() {
    let numero = parseFloat(document.getElementById("numero").value);

    let resultado = Math.abs(numero);

    document.getElementById("resultado").innerText = resultado;
}*/

/*6. Mayor y menor de varios números

Objetivo: usar Math.max() y Math.min()

function mayorMenor() {
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let n3 = parseFloat(document.getElementById("n3").value);

    let mayor = Math.max(n1, n2, n3);
    let menor = Math.min(n1, n2, n3);

    document.getElementById("resultado").innerText =
        "Mayor: " + mayor + " Menor: " + menor;
}*/

/*9. Calcular seno, coseno y tangente

Objetivo: usar funciones trigonométricas

function calcularTrigonometria() {
    let grados = parseFloat(document.getElementById("grados").value);
    let radianes = grados * (Math.PI / 180);

    let seno = Math.sin(radianes);
    let coseno = Math.cos(radianes);
    let tangente = Math.tan(radianes);

    document.getElementById("resultado").innerText =
        "Seno: " + seno +
        " Coseno: " + coseno +
        " Tangente: " + tangente;
}*/

