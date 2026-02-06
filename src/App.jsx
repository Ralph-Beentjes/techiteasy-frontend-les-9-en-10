import './App.css';
import {televisionsSold} from "./helpers/televisionsSold.js";
import {televisionsBought} from "./helpers/televisionsBought.js";
import {televisionsInStock} from "./helpers/televisionsInStock.js";
import {bestSellingTvInfo} from "./helpers/bestSellingTvInfo.js";
import {televisionPrice} from "./helpers/televisionPrice.js";
import {availableSizes} from "./helpers/availableSizes.js";
import {availableSizesTvList} from "./helpers/availableSizes.js";
import {bestSellingTv} from "./constants/inventory.js";
import {tvInfo} from "./helpers/bestSellingTvInfo.js";
import {listTelevisionPrice} from "./helpers/televisionPrice.js";
import {inventory} from "./constants/inventory.js";
import checkIcon from './assets/check.png';
import notIcon from './assets/minus.png';
import showOutcomeInConsole from './constants/oefenbestand.js';

function handleClickMostSold(){
    const televisionsMostSold = inventory.sort((a, b) => {
        if (a.sold > b.sold){
            return -1;
        } else if (b.sold > a.sold){
            return 1;
        } else {
            return 0;
        }
    });

    console.log(televisionsMostSold);
}

function handleClickCheapestFirst(){
    const televisionsCheapest = inventory.sort((a, b) => {
        if (a.price > b.price){
            return 1;
        } else if (b.price > a.price){
            return -1;
        } else {
            return 0;
        }
    });

    console.log(televisionsCheapest);
}

function handleClickBestForSport(){
    const televisionsForSport = inventory.sort((a, b) => {
        if (a.refreshRate > b.refreshRate){
            return -1;
        } else if (b.refreshRate > a.refreshRate){
            return 1;
        } else {
            return 0;
        }
    });

    console.log(televisionsForSport);
}

function iconCheck(options){
    if (options.applicable === true){
        return <img src={checkIcon} alt='check-icoontje' className='iconImage'/>;
    } else {
        return <img src={notIcon} alt='minus-icoontje' className='iconImage'/>
    }
}

function App() {

    showOutcomeInConsole();

    return (
    <>
        <h1>Tech It Easy</h1>
        <div className="stockStatus">
            <div className="televisionsSoldContainer">
                <p className="televisionsSold">Aantal verkochte producten:</p>
                <p className="televisionsSold">{televisionsSold()}</p></div>
            <div className="televisionsBoughtContainer">
                <p className="televisionsBought">Aantal ingekochte producten: </p>
                <p className="televisionsBought">{televisionsBought()}</p></div>
            <div className="televisionsInStockContainer">
                <p className="televisionsInStock">Aantal te verkopen producten: </p>
                <p className="televisionsInStock">{televisionsInStock()} </p></div>
        </div>

        <h2>Best verkochte TV</h2>
        <div className="bestSellingTvInfo">
            <div>
                <img src={bestSellingTv.sourceImg} alt="Afbeelding van de best-verkochte TV" className="televisionListImage"/>
            </div>
            <div>
                <p className="televisionName">{bestSellingTvInfo()}</p>
                <p className="televisionPrice">{televisionPrice()}</p>
                <p className="televisionSizes">{availableSizes()}</p>
                <ul className="bestSellingCheckList">
                    <li><img src={checkIcon} alt="check icoon" className="iconImage"/> wifi </li>
                    <li><img src={notIcon} alt="minus-icoontje" className="iconImage"/> speech </li>
                    <li><img src={checkIcon} alt="check icoon" className="iconImage"/> hdr </li>
                    <li><img src={checkIcon} alt="check icoon" className="iconImage"/> bluetooth </li>
                    <li><img src={notIcon} alt="minus-icoontje" className="iconImage"/> ambilight </li>
                </ul>
            </div>
        </div>
        <h2>Alle TV's</h2>
        <div className="sortButtons">
            <button type="button" onClick={handleClickMostSold}>Meest verkocht eerst</button>
            <button type="button" onClick={handleClickCheapestFirst}>Goedkoopste eerst</button>
            <button type="button" onClick={handleClickBestForSport}>Meest geschikt voor sport eerst</button>
        </div>
        <ul className="allTelevisions">
            {inventory.map((tv) => {
                return <li key={tv.type}>
                    <div className="televisionListFlexbox">
                    <div>
                        <img src={tv.sourceImg} alt="Afbeelding van de TV" className="televisionListImage" />
                    </div>
                    <div>
                        <p className="televisionName">{tvInfo(tv)}</p>
                        <p className="televisionPrice">{listTelevisionPrice(tv)}</p>
                        <p className="televisionSizes">{availableSizesTvList(tv)}</p>
                        <ul className="checkList">
                            {tv.options.map((options) => {
                                return <li>{iconCheck(options)} {options.name}</li>;
                            })}
                        </ul>
                    </div>
                    </div>
                </li>
            })}
        </ul>
    </>
  )
}

export default App
