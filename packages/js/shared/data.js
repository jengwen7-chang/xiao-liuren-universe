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
