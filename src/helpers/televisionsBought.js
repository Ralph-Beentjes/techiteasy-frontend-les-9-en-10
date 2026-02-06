import {inventory} from "../constants/inventory.js";


export function televisionsBought() {
    let televisionsBoughtCounter = 0;

    for (let i = 0; i < inventory.length; i++){
        televisionsBoughtCounter += inventory[i].originalStock;
    }

    return televisionsBoughtCounter;
}