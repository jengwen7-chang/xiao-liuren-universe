# 小六壬預測套件

本套件實作本倉庫採用的**專案九宮版**，不是對單一古代道家正統的宣稱。閱讀規則前，請先看[截圖原稿逐字整理](../../docs/nine-palace-manuscript.md)與[九宮規則、來源差異及補充界線](../../docs/nine-palace-method.md)。

## 功能

- 三數起卦：依專案九宮順序計算三步落點。
- 時間起卜：輸入農曆月、日與時辰序號，套用本專案九宮循環。
- 隨機起卦、九宮資料及方位查詢。

三數起卦時，每一步都把起始位置算作 1，餘數 0 視為 9：

```text
第一步落點 = n1 mod 9（餘 0 當 9）
第二步落點 = (n1 + n2 - 1) mod 9（餘 0 當 9）
第三步落點 = (n1 + n2 + n3 - 2) mod 9（餘 0 當 9）
```

例如 `2、5、8` 得 `留連 → 空亡 → 赤口`。API 結果中的 `steps` 提供起點與中點，第三步落點列在結論中。時間起卜的輸入範圍、公式與截圖原稿未涵蓋的地方，詳見[規則文件](../../docs/nine-palace-method.md)。

## 安裝

```bash
pip install xiao-liuren-predict
```

## 使用方式

### 命令列

```bash
# 三數起卦
xiao-liuren --n1 1 --n2 7 --n3 5

# 時間起卜（農曆月、日、時辰序號）
xiao-liuren --month 1 --day 17 --hour 1

# 隨機一卦
xiao-liuren --random
```

### Python API

```python
from xiao_liu_ren import XiaoLiuRen

diviner = XiaoLiuRen()

result = diviner.divine(1, 7, 5)
print(result)

time_result = diviner.divine_by_time(1, 17, 1)
print(time_result)
```

## API

| 方法 | 說明 |
|---|---|
| `divine(n1, n2, n3)` | 三數起卦；各輸入 1–9 |
| `divine_by_time(month, day, hour)` | 時間起卜；農曆月 1–12、日 1–30、時辰序號 1–12 |
| `get_position(hexagram)` | 取得資料表中的方位字串 |

## 解讀欄位

資料表中的掌位五行以截圖手指圖為準。`特質`、`神煞`、`尋物`、`辦事求職`、`感情人際`、`疾病身體` 等解說欄位屬專案補充整理，不是截圖逐字稿，也不代表已由截圖證實的統一規則。留連方位與病符五行的原稿差異請見[九宮規則文件](../../docs/nine-palace-method.md)。

## License

MIT License
