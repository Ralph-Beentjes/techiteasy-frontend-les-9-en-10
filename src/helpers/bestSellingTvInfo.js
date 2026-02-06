import {bestSellingTv} from "../constants/inventory.js";

export function bestSellingTvInfo() {
    return bestSellingTv.brand + ' ' + bestSellingTv.type + ' - ' + bestSellingTv.name;
}

export function tvInfo(tv) {
    return `${tv.brand} ${tv.type} - ${tv.name}`;
}