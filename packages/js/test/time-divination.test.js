const { test } = require('node:test');
const assert = require('node:assert/strict');
const { XiaoLiuRen } = require('../xiao_liu_ren');

const diviner = new XiaoLiuRen();

const nineGridMapping = [
    '大安', '留連', '速喜', '赤口', '小吉', '空亡', '病符', '桃花', '天德'
];

test('three-number divination matches the original hand diagram mapping', () => {
    nineGridMapping.forEach((expected, index) => {
        const result = diviner.divine(index + 1, 1, 1);
        assert.equal(result.結論.卦名, expected, `position ${index + 1}`);
    });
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
