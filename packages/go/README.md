# 小六壬預測系統（Go）

本套件實作本倉庫的專案九宮版。請參閱[截圖原稿逐字稿](../../docs/nine-palace-manuscript.md)及[九宮版規則、差異與補充界線](../../docs/nine-palace-method.md)。

## 安裝與執行

```bash
go run main.go
```

編譯後執行：

```bash
go build -o xiao-liuren main.go
./xiao-liuren
```

## API 接口

```bash
# 三數起卦
curl "http://localhost:3007/divine?n1=1&n2=7&n3=5"

# 時間起卜
curl "http://localhost:3007/time?month=1&day=17&hour=1"

# 隨機一卦
curl "http://localhost:3007/random"
```

## License

MIT
