import {inventory} from "../constants/inventory.js";
import {televisionsBought} from "./televisionsBought.js";
import {televisionsSold} from "./televisionsSold.js";

export function televisionsInStock() {
    for (let i = 0; i < inventory.length; i++){
        return televisionsBought() - televisionsSold();
    }
}