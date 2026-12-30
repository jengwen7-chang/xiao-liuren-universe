# 小六壬預測系統（JavaScript）

Node.js 套件實作本倉庫定義的專案九宮版；版本範圍與來源差異請看[截圖原稿逐字稿](../../docs/nine-palace-manuscript.md)和[九宮版規則文件](../../docs/nine-palace-method.md)。

## 安裝

```bash
npm install xiao-liuren
```

## 使用方式

### 命令列

```bash
npm install
npm start

# 或直接測試
node -e "const {XiaoLiuRen}=require('./xiao_liu_ren'); console.log(new XiaoLiuRen().divine(1,7,5))"
```

### Fastify API

```bash
npm start

# 三數起卦
curl "http://localhost:3006/divine?n1=1&n2=7&n3=5"

# 時間起卜
curl "http://localhost:3006/time?month=1&day=17&hour=1"

# 隨機一卦
curl "http://localhost:3006/random"

# 查詢方位
curl "http://localhost:3006/position?hexagram=大安"
```

### JavaScript API

```javascript
const { XiaoLiuRen } = require('xiao-liuren');

const diviner = new XiaoLiuRen();
const result = diviner.divine(1, 7, 5);
const timeResult = diviner.divineByTime(1, 17, 1);
const randomResult = diviner.random();

console.log(result, timeResult, randomResult);
```

## API 接口

| 方法 | 說明 |
|---|---|
| `/divine?n1=&n2=&n3=` | 三數起卦 |
| `/time?month=&day=&hour=` | 時間起卜 |
| `/random` | 隨機一卦 |
| `/position?hexagram=` | 查詢方位 |

## License

MIT
