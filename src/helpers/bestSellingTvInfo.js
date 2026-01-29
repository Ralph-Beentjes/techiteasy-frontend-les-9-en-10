import {bestSellingTv} from "../constants/inventory.js";

export function bestSellingTvInfo() {
    return bestSellingTv.brand + ' ' + bestSellingTv.type + ' - ' + bestSellingTv.name;
}