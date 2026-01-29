import {bestSellingTv} from "../constants/inventory.js";

export function televisionPrice(){
    return '€' + bestSellingTv.price + ',-';
}