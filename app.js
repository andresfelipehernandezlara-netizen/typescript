"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var suma_js_1 = require("./suma.js");
var persona_js_1 = require("./persona.js");
var resultado = (0, suma_js_1.sumar)(5, 3);
console.log("Resultado:", resultado);
var persona = new persona_js_1.Persona("Andres", 18);
console.log(persona.saludar());
