const nombrePersona = "Ana";
let edadPersona = 53;
let embarazada = false;
let a = 7.5;
let b = 3;

console.log(`${nombrePersona}
${edadPersona}
${embarazada}`
);
console.log(`Suma: ${a+b}
Resta: ${a-b}
Multiplicación: ${a*b}
División: ${a/b}`);

//Functions
const mult = (x, y) => {
return x*y;
}

const saludo = () => {
    return `Hello ${nombrePersona}`;
}

const edadEn10 = (x) => {
    return x + 10;
}

console.log(mult(a, b))
console.log(saludo())
console.log(edadEn10(edadPersona))
