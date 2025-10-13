import { Gep } from "./gep.js";
let gep1 = new Gep()
let gep2 = new Gep(8192, false)

gep1.kapcsol()
gep2.kapcsol()
console.log(gep1)
console.log(gep2)
console.log(gep1.programMasol(800), gep1.programMasol(400))
console.log(gep2.programMasol(1))