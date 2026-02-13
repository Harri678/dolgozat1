export class NapiIdojaras {
    constructor(nap, max, min, idojaras){
        this.nap = nap
        this.max = max
        this.min = min
        this.idojaras = idojaras
    }

    toString(){
        return `nap: ${this.nap}, max: ${this.max}, min: ${this.min}, idojaras: ${this.idojaras}`
    }
}