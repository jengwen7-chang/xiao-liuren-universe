/**
 * 小六壬共享資料
 * 以 data.json 為單一來源，並保留舊版匯出別名。
 */

const data = require('./data.json');
const grid = data.grid;
const gridByName = Object.values(grid).reduce((acc, item) => {
    acc[item.name] = item;
    return acc;
}, {});
const nineGrid = data.nineGrid;
const baseSix = data.baseSix;

module.exports = {
    grid,
    gridByName,
    nineGrid,
    baseSix,
    GRID: grid,
    NINE_GRID: nineGrid,
    BASE_SIX: baseSix
};
