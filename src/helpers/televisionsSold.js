import {inventory} from "../constants/inventory.js";


export function televisionsSold() {
    let televisionsSoldCounter = 0;

    for (let i = 0; i < inventory.length; i++){
        televisionsSoldCounter += inventory[i].sold;
    }

    return televisionsSoldCounter;
}