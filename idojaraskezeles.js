import * as readline from 'node:readline/promises';
import { NapiIdojaras } from './NapiIdojaras.js';
import fs from "node:fs"
import * as csv from "csv/sync"

export async function maiidojaras(){

    const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    });

    const max = parseInt(await rl.question("Adja meg a mai maximum hőmérsékletet: "))
    const min = parseInt(await rl.question("Adja meg a mai minimum hőmérsékletet: "))
    const idojaras = await rl.question("Adja meg a mai idojarasi körülményt: ")
    rl.close()
    const d = new Date()
    const nap = d.getDay()

    return new NapiIdojaras(nap, max, min, idojaras)
}

export function beolvas(fajlnev){
    let napok = []
    const tartalom = fs.readFileSync(fajlnev, "utf-8")
    const feldolgozott = csv.parse(tartalom, {
        delimiter: ";",
        columns: true
    })

    feldolgozott.forEach(sor => {
        napok.push(new NapiIdojaras(parseInt(sor.nap), parseInt(sor.max), parseInt(sor.min), sor.időjárás))
    })

    return napok
}
