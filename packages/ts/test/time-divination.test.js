const { test } = require('node:test');
const assert = require('node:assert/strict');

require('ts-node').register({
    transpileOnly: true,
    compilerOptions: {
        module: 'commonjs',
        moduleResolution: 'node',
        resolveJsonModule: true,
        esModuleInterop: true,
        target: 'ES2020'
    }
});

const { divine, divineByTime } = require('../../core/divine.ts');
const nineGridMapping = [
    '大安', '留連', '速喜', '赤口', '小吉', '空亡', '病符', '桃花', '天德'
];

test('three-number divination matches the original hand diagram mapping', () => {
    nineGridMapping.forEach((expected, index) => {
        const result = divine(index + 1, 1, 1);
        assert.equal(result.結論.卦名, expected, `position ${index + 1}`);
    });
});

test('shared core uses the nine-grid sequence across wraparound', () => {
    const result = divineByTime(9, 10, 11);

    assert.equal(result.結論.卦名, '大安');
    assert.deepEqual(result.steps, { 起點: '天德', 中點: '天德' });
});

test('shared core uses nine-grid positions at month/day/hour boundaries', () => {
    const result = divineByTime(12, 30, 12);

    assert.equal(result.結論.卦名, '病符');
    assert.deepEqual(result.steps, { 起點: '速喜', 中點: '小吉' });
});

test('shared core preserves the initial position for 1/1/1', () => {
    const result = divineByTime(1, 1, 1);

    assert.equal(result.結論.卦名, '大安');
    assert.deepEqual(result.steps, { 起點: '大安', 中點: '大安' });
});
