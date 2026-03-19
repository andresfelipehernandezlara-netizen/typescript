import { sumar } from "./suma.js"
import { Persona } from "./persona.js"

const resultado = sumar(5, 3)

console.log("Resultado:", resultado)

const persona = new Persona("pirlo", 17)

console.log(persona.saludar())