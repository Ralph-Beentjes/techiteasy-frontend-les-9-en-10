import {inventory} from './inventory.js';

function showOutcomeInConsole() {

    const tvNames = inventory.map((tvName) => {
        return tvName.type;
    })

    const tvSoldOut = inventory.filter((tvStock) => {
        if (tvStock.originalStock - tvStock.sold === 0){
            return tvStock;
        }
    })

    const tvFinder = inventory.find((tv) => {
        return tv.type.includes("NH3216SMART")
    })

    const sportTv = inventory.map((tv) => {
        if (tv.refreshRate >= 100){
            return 'name: ' + tv.name + ' suitable: true';
        } else {
            return 'name: ' + tv.name + ' suitable: false';
        }
    })

    const bigTv = inventory.filter((tv) => {
        return tv.availableSizes.some(num => num >= 65)
    })

    const ambiLightTv = inventory.filter((tv) => {
        const ambiLightOption = tv.options.find((option) => {
            return option.name === 'ambiLight'
        });

        return ambiLightOption.applicable === true;
    })

    console.log(ambiLightTv);
}

export default showOutcomeInConsole;