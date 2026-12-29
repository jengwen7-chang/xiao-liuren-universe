const { test } = require('node:test');
const assert = require('node:assert/strict');
const moduleApi = require('../xiao_liu_ren');
const { XiaoLiuRen, grid, nineGrid, GRID, NINE_GRID } = moduleApi;
const packagedData = require('../shared/data.json');
const canonicalData = require('../../shared/data.json');

const diviner = new XiaoLiuRen();
const nineGridMapping = [
    '大安', '留連', '速喜', '赤口', '小吉', '空亡', '病符', '桃花', '天德'
];

test('numeric grid and three-number divination match the original hand diagram', () => {
    assert.deepEqual(nineGrid, nineGridMapping);
    assert.deepEqual(packagedData, canonicalData);
    nineGridMapping.forEach((expected, index) => {
        assert.equal(grid[index + 1].name, expected, `grid position ${index + 1}`);
        assert.equal(diviner.divine(index + 1, 1, 1).結論.卦名, expected, `divination position ${index + 1}`);
    });
});

test('legacy GRID and NINE_GRID exports remain available', () => {
    assert.equal(GRID, grid);
    assert.equal(NINE_GRID, nineGrid);
});

test('time divination uses the nine-grid sequence across wraparound', () => {
    const result = diviner.divineByTime(9, 10, 11);

    assert.equal(result.結論.卦名, '大安');
    assert.deepEqual(result.steps, { 起點: '天德', 中點: '天德' });
});

test('time divination uses nine-grid positions at month/day/hour boundaries', () => {
    const result = diviner.divineByTime(12, 30, 12);

    assert.equal(result.結論.卦名, '病符');
    assert.deepEqual(result.steps, { 起點: '速喜', 中點: '小吉' });
});

test('time divination preserves the initial position for 1/1/1', () => {
    const result = diviner.divineByTime(1, 1, 1);

    assert.equal(result.結論.卦名, '大安');
    assert.deepEqual(result.steps, { 起點: '大安', 中點: '大安' });
});
