String.prototype.concatenarPalabra = function(palabra){
    return this + " " + palabra;
}

const palabra = "Hola";
console.log(palabra.concatenarPalabra("muy buenas chavales"));