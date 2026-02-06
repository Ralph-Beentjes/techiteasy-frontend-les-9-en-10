import {bestSellingTv} from "../constants/inventory.js";

export function televisionPrice(){
    return '€' + bestSellingTv.price + ',-';
}

export function listTelevisionPrice(tv){
    return '€ ' + tv.price + ',-';
}