import './App.css';
import {televisionsSold} from "./helpers/televisionsSold.js";
import {televisionsBought} from "./helpers/televisionsBought.js";
import {televisionsInStock} from "./helpers/televisionsInStock.js";
import {bestSellingTvInfo} from "./helpers/bestSellingTvInfo.js";
import {televisionPrice} from "./helpers/televisionPrice.js";
import {availableSizes} from "./helpers/availableSizes.js";
import {bestSellingTv} from "./constants/inventory.js";
import {inventory} from "./constants/inventory.js";
import checkIcon from './assets/check.png';
import notIcon from './assets/minus.png';
import showOutcomeInConsole from './constants/oefenbestand.js';

function handleClickMostSold(){
    console.log('Meest verkocht eerst');
}

function handleClickCheapestFirst(){
    console.log('Goedkoopste eerst');
}

function handleClickBestForSport(){
    console.log('Meest geschikt voor sport eerst')
}

function App() {

    showOutcomeInConsole();

    return (
    <>
        <h1>Begin hier met met maken van de applicatie!</h1>
        <p className="televisionsSold">{televisionsSold()}</p>
        <p className="televisionsBought">{televisionsBought()}</p>
        <p className="televisionsInStock">{televisionsInStock()} </p>

        <div className="bestSellingTvInfo">
            <div>
                <img src={bestSellingTv.sourceImg} alt="Afbeelding van de best-verkochte TV" />
            </div>
            <div>
                <p className="televisionName">{bestSellingTvInfo()}</p>
                <p className="televisionPrice">{televisionPrice()}</p>
                <p className="televisionSizes">{availableSizes()}</p>
                <p><img src={checkIcon} alt="check icoon" /> wifi <img src={notIcon} alt="minus-icoontje" /> speech <img src={checkIcon} alt="check icoon" /> hdr <img src={checkIcon} alt="check icoon" /> bluetooth <img src={notIcon} alt="minus-icoontje" /> ambilight</p>
            </div>
        </div>
        <ul>
            {inventory.map((tv) => {
                return <li>{tv.brand}</li>
            })}
        </ul>
        <button type="button" onClick={handleClickMostSold}>Meest verkocht eerst</button>
        <button type="button" onClick={handleClickCheapestFirst}>Goedkoopste eerst</button>
        <button type="button" onClick={handleClickBestForSport}>Meest geschikt voor sport eerst</button>
    </>
  )
}

export default App
