import { maiidojaras } from "./idojaraskezeles.js"
import { NapiIdojaras } from "./NapiIdojaras.js"
import { beolvas } from "./idojaraskezeles.js"

//const teszt = new NapiIdojaras(5, 43, 23, "napos")
//console.log(teszt.toString())

let lista = beolvas("idojaras.csv")
lista.push(await maiidojaras())

function legmagasabbHomerseklet(){
    let legnagyobb = 0
    let legnagyobbNap = ""
    lista.forEach(elem => {
        if(elem.max > legnagyobb){
            legnagyobb = elem.max
            legnagyobbNap = elem.nap
        }
    });
    return legnagyobbNap
}

console.log(legmagasabbHomerseklet())