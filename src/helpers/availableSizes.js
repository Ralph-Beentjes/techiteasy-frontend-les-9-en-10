import {bestSellingTv} from "../constants/inventory.js";

export function availableSizes(){
    let availableSizes = '';

    for (let i = 0; i < bestSellingTv.availableSizes.length; i++){
        availableSizes += bestSellingTv.availableSizes[i] + ' inches (' + Math.round(bestSellingTv.availableSizes[i] * 2.54) + ' cm) | ';
    }

    return availableSizes;
}